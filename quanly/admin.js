const auth = "https://bmeilrnajnsovxgizmfp.supabase.co/auth/v1";
const apikey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJtZWlscm5ham5zb3Z4Z2l6bWZwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUxMDc4NDcsImV4cCI6MjExMDY4Mzg0N30.1NtIoRQEbzOJfubx9BUdcPsvUMiiSOw0ss6XJOL1Hec";
const api = 'https://telegram-ticket-system.vercel.app/api/store-admin';

const el = (id) => document.getElementById(id);
const labels = { products: 'Sản phẩm', documents: 'Tài liệu', tickets: 'Ticket hỗ trợ', refund: 'Tính tiền hoàn và xuất hóa đơn', wheel: 'Vòng quay trúng thưởng' };
const sectionHelp = {
  products: 'Thay đổi giá và mô tả sẽ hiển thị trên cửa hàng.',
  documents: 'Tìm theo tên hoặc thư viện để sửa tên hiển thị và ghi chú.',
  tickets: 'Tìm theo mã hoặc tên khách hàng, rồi lọc theo trạng thái xử lý.',
  refund: 'Nhập thông tin tài khoản và mô tả cần ghi trên hóa đơn.',
  wheel: 'Bật vòng quay trên trang chủ, quản lý phần quà và đối chiếu mã khách gửi.',
};
const searchHints = { products: 'Tên sản phẩm…', documents: 'Tên hoặc chủ đề…', tickets: 'Mã hoặc tên khách…' };
const collections = { guides: 'Hướng dẫn và quy tắc', courses: 'Khóa học của Patrick Tech' };
const statuses = { PENDING: 'Chờ tiếp nhận', IN_PROGRESS: 'Đang xử lý', COMPLETED: 'Hoàn thành', CANCELLED: 'Đã hủy' };
const number = new Intl.NumberFormat('vi-VN');
const collator = new Intl.Collator('vi', { numeric: true, sensitivity: 'base' });
const dialog = el('dialog');
const pageSize = 20;
let token;
let section = 'products';
let rows = [];
let page = 1;
let activeLoad;
let unmountRefund;
let editable = false;
let saving = false;
let current;

const normalize = (text) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/đ/g, 'd').trim();
const adminHeaders = () => ({ Authorization: 'Bearer ' + token });

function setStatus(message, tone = '') {
  el('status').textContent = message;
  el('status').dataset.tone = tone;
}

async function request(url, options = {}) {
  const timeout = AbortSignal.timeout(10000);
  const signal = options.signal ? AbortSignal.any([options.signal, timeout]) : timeout;
  const response = await fetch(url, { ...options, signal, cache: 'no-store' });

  if (!response.ok) {
    const error = new Error('Dịch vụ chưa sẵn sàng.');
    error.status = response.status;
    throw error;
  }
  return response.json();
}

function clearRefundPanel() {
  unmountRefund?.();
  unmountRefund = undefined;
  el('refund-admin').hidden = true;
}

function endSession(message = '') {
  token = undefined;
  activeLoad?.abort();
  dialog.close();
  current = undefined;
  rows = [];
  editable = false;
  el('rows').replaceChildren();
  clearWheelPanel();
  clearRefundPanel();
  el('fields').replaceChildren();
  resetFilters();
  el('panel').hidden = true;
  el('logout').hidden = true;
  el('login').hidden = false;
  el('password').value = '';
  el('login-status').textContent = message;
  el('password').focus();
}

el('login').onsubmit = async (event) => {
  event.preventDefault();
  el('login-submit').disabled = true;
  el('login-status').textContent = 'Đang xác thực…';

  try {
    const session = await request(auth + '/token?grant_type=password', {
      method: 'POST',
      headers: { apikey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'store-admin@patricktechmedia.store', password: el('password').value }),
    });
    if (!session.access_token || session.user?.app_metadata?.store_role !== 'storefront_admin') {
      endSession('Tài khoản này không có quyền quản trị cửa hàng.');
      return;
    }

    token = session.access_token;
    section = 'products';
    el('password').value = '';
    el('login-status').textContent = '';
    el('login').hidden = true;
    el('panel').hidden = false;
    el('logout').hidden = false;
    el('heading').focus();
    void load();
  } catch (error) {
    el('login-status').textContent = [400, 401].includes(error.status)
      ? 'Mật khẩu không đúng hoặc tài khoản chưa sẵn sàng.'
      : 'Chưa kết nối được dịch vụ đăng nhập. Vui lòng thử lại.';
  } finally {
    el('login-submit').disabled = false;
  }
};

el('logout').onclick = () => {
  const previousToken = token;
  endSession('Bạn đã đăng xuất.');
  if (previousToken) {
    void fetch(auth + '/logout?scope=local', {
      method: 'POST',
      headers: { apikey, Authorization: 'Bearer ' + previousToken },
      keepalive: true,
    }).catch(() => {});
  }
};

function walkDocuments(items, collection, path = []) {
  return items.flatMap((item) => item.kind === 'folder'
    ? walkDocuments(item.items, collection, [...path, item.name])
    : [{ id: item.id, title: item.name, url: item.url, collection, path: path.join(' / '), kind: item.kind }]
  );
}

async function readPublished(selected, signal) {
  if (selected === 'products') return (await request('/catalog.json', { signal })).products;

  const sources = await Promise.all(Object.keys(collections).map(async (collection) => {
    const catalog = await request('/resources-' + collection + '.json', { signal });
    return walkDocuments(catalog.items, collection);
  }));
  return sources.flat();
}

function mergeChanges(base, changes, selected) {
  const byId = new Map(base.map((item) => [String(item.id), { ...item, id: String(item.id) }]));
  for (const change of changes) {
    if (change.section !== selected) continue;
    const prior = byId.get(change.id);
    if (selected === 'documents') {
      if (prior) byId.set(change.id, { ...prior, ...change.content, removed: change.removed });
    } else if (change.removed) {
      byId.delete(change.id);
    } else {
      byId.set(change.id, { ...prior, ...change.content, id: change.id });
    }
  }
  return [...byId.values()];
}

const node = (tag, text, className) => {
  const element = document.createElement(tag);
  if (text !== undefined) element.textContent = text;
  if (className) element.className = className;
  return element;
};

function metaFor(row) {
  if (section === 'documents') {
    return [collections[row.collection], row.path, row.removed && 'Đang ẩn'].filter(Boolean).join(' · ');
  }
  return Number(row.price) > 0 ? number.format(row.price) + ' ₫' : (row.priceText || 'Liên hệ');
}

function renderRows() {
  const query = normalize(el('search').value);
  const collection = el('collection').value;
  const ticketStatus = el('ticket-status').value;
  const filtered = rows.filter((row) => {
    if (section === 'documents' && collection && row.collection !== collection) return false;
    if (section === 'tickets' && ticketStatus && row.status !== ticketStatus) return false;
    const context = section === 'tickets' ? statuses[row.status] : metaFor(row);
    return !query || normalize([row.title, row.id, context].filter(Boolean).join(' ')).includes(query);
  });
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  page = Math.min(page, totalPages);
  const offset = (page - 1) * pageSize;
  const fragment = document.createDocumentFragment();

  for (const row of filtered.slice(offset, offset + pageSize)) {
    const item = node('li', undefined, 'record');
    const details = node('div', undefined, 'record-text');
    if (section === 'tickets') {
      const status = node('span', statuses[row.status] || row.status || 'Chưa rõ trạng thái', 'ticket-state');
      status.dataset.state = row.status || '';
      details.append(node('strong', row.client_name || row.id), node('small', row.id, 'ticket-code'), status);
    } else {
      details.append(node('strong', row.title || String(row.id)), node('small', metaFor(row)));
    }
    item.append(details);
    if (editable) {
      const action = node('button', 'Chỉnh sửa', 'button secondary');
      action.type = 'button';
      action.dataset.recordId = row.id;
      action.setAttribute('aria-label', 'Chỉnh sửa ' + (row.title || row.id));
      action.onclick = () => edit(row);
      item.append(action);
    } else if (section === 'documents' && row.url) {
      const link = node('a', 'Mở trên Drive', 'button secondary');
      link.href = row.url;
      link.target = '_blank';
      link.rel = 'noreferrer';
      item.append(link);
    }
    fragment.append(item);
  }

  el('rows').replaceChildren(fragment);
  el('count').textContent = number.format(filtered.length) + ' / ' + number.format(rows.length) + ' mục';
  if (totalPages > 1) {
    el('count').textContent += ' · Đang xem ' + number.format(offset + 1) + '–' + number.format(Math.min(offset + pageSize, filtered.length));
  }
  el('clear-filters').hidden = !el('search').value && !collection && !ticketStatus;
  el('page-number').textContent = 'Trang ' + number.format(page) + ' / ' + number.format(totalPages);
  el('prev-page').disabled = page === 1;
  el('next-page').disabled = page === totalPages;
  el('pagination').hidden = totalPages === 1;
  el('empty').hidden = filtered.length > 0;
  el('empty').textContent = rows.length ? 'Không có mục nào khớp bộ lọc.' : 'Chưa có dữ liệu trong mục này.';
}

function resetFilters() {
  el('search').value = '';
  el('collection').value = '';
  el('ticket-status').value = '';
  page = 1;
}

function applyFilters() {
  page = 1;
  renderRows();
}

function goToPage(delta) {
  page += delta;
  renderRows();
  el('count').focus();
}

function showRows(data, canWrite, message, tone = '') {
  rows = [...data];
  if (section !== 'tickets') rows.sort((a, b) => collator.compare(a.title, b.title));
  editable = canWrite;
  el('filters').hidden = false;
  el('count').hidden = false;
  el('add').disabled = !canWrite;
  setStatus(message, tone);
  renderRows();
}

const wheelMethods = { zalo: 'Zalo', telegram: 'Telegram', email: 'Email' };

function requestWheelAdmin(values, signal) {
  return request(auth.replace('/auth/v1', '/rest/v1/rpc/store_wheel_admin'), {
    method: 'POST',
    headers: { apikey, ...adminHeaders(), 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
    signal,
  });
}

function clearWheelPanel() {
  el('wheel-admin').hidden = true;
  el('wheel-inventory').replaceChildren();
  el('wheel-claims').replaceChildren();
  el('wheel-add').reset();
  el('wheel-search').reset();
  delete el('wheel-add').dataset.prizeId;
}

function renderWheelPanel(data, code = '') {
  el('wheel-state').textContent = data.enabled ? 'Đang bật vòng quay' : 'Đang tắt vòng quay';
  el('wheel-toggle').textContent = data.enabled ? 'Tắt vòng quay' : 'Bật vòng quay';
  el('wheel-toggle').onclick = () => changeWheel({ p_action: 'toggle', p_enabled: !data.enabled });

  el('wheel-inventory').replaceChildren(...data.prizes.map((prize) => {
    const item = node('li', undefined, 'record');
    const details = node('div', undefined, 'record-text');
    details.append(node('strong', prize.title), node('small', 'Còn lại ' + number.format(prize.remaining)));

    const actions = node('div', undefined, 'actions');
    const editButton = node('button', 'Sửa', 'button secondary');
    editButton.type = 'button';
    editButton.dataset.recordId = prize.id;
    editButton.setAttribute('aria-label', 'Sửa phần quà ' + prize.title);
    editButton.onclick = () => edit(prize);

    const removeButton = node('button', 'Xóa', 'button danger');
    removeButton.type = 'button';
    removeButton.setAttribute('aria-label', 'Xóa phần quà ' + prize.title);
    removeButton.onclick = () => {
      if (!confirm('Xóa phần quà “' + prize.title + '” khỏi vòng quay? Phiếu đã cấp vẫn tra cứu được.')) return;
      void changeWheel({ p_action: 'remove', p_id: prize.id, p_expected: prize.revision });
    };

    actions.append(editButton, removeButton);
    item.append(details, actions);
    return item;
  }));

  el('wheel-claim-result').textContent = code
    ? (data.claims.length ? 'Tìm thấy phiếu.' : 'Không tìm thấy mã khuyến mãi này.')
    : (data.claims.length ? 'Hiển thị tối đa 30 phiếu gần nhất.' : 'Chưa có phiếu nhận quà.');
  el('wheel-claims').replaceChildren(...data.claims.map((claim) => {
    const item = node('li', undefined, 'record');
    const details = node('div', undefined, 'record-text');
    const time = new Date(claim.claimed_at).toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });
    details.append(
      node('strong', claim.code, 'ticket-code'),
      node('small', claim.title),
      node('small', wheelMethods[claim.method] + ' · ' + claim.contact),
      node('small', time),
    );
    item.append(details);
    return item;
  }));
  el('wheel-admin').hidden = false;
  editable = true;
}

async function changeWheel(values) {
  if (!token || section !== 'wheel' || el('wheel-controls').disabled) return;
  const session = token;
  const view = activeLoad;
  const code = el('wheel-search').elements.namedItem('code').value.trim();
  el('wheel-controls').disabled = true;
  el('reload').disabled = true;
  setStatus('Đang xử lý…');
  try {
    const data = await requestWheelAdmin({ ...values, p_code: code }, view?.signal);
    if (token !== session || section !== 'wheel' || activeLoad !== view) return;
    if (data.status === 'conflict') {
      await load('Phần quà vừa thay đổi. Hãy kiểm tra lại danh sách.', 'warning');
    } else if (data.status !== 'ok') {
      setStatus('Kiểm tra lại tên hoặc số lượng phần quà.', 'warning');
    } else {
      if (values.p_action === 'add') {
        el('wheel-add').reset();
        delete el('wheel-add').dataset.prizeId;
      }
      renderWheelPanel(data, code);
      const message = values.p_action === 'remove' ? 'Đã xóa phần quà.' : 'Đã lưu thay đổi.';
      setStatus(values.p_action === 'read' ? '' : message, 'success');
      if (values.p_action === 'remove') el('heading').focus();
    }
  } catch (error) {
    if (token === session && section === 'wheel' && activeLoad === view && !sessionError(error)) {
      setStatus('Chưa xác nhận được thay đổi. Hãy thử lại hoặc bấm Tải lại.', 'warning');
    }
  } finally {
    if (token === session && section === 'wheel' && activeLoad === view) {
      el('wheel-controls').disabled = false;
      el('reload').disabled = false;
    }
  }
}

el('wheel-add').onsubmit = (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const fields = new FormData(form);
  form.dataset.prizeId ||= crypto.randomUUID();
  void changeWheel({
    p_action: 'add',
    p_id: form.dataset.prizeId,
    p_title: fields.get('title'),
    p_quantity: Number(fields.get('quantity')),
  });
};
el('wheel-search').onsubmit = (event) => {
  event.preventDefault();
  void changeWheel({ p_action: 'read' });
};

function sessionError(error) {
  if (error.status !== 401 && error.status !== 403) return false;
  endSession(error.status === 401 ? 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.' : 'Tài khoản này không còn quyền quản trị.');
  return true;
}

async function load(successMessage = '', messageTone = 'success') {
  if (!token) return;
  activeLoad?.abort();
  const controller = new AbortController();
  activeLoad = controller;
  const selected = section;
  const { signal } = controller;

  el('heading').textContent = labels[selected];
  el('section-help').textContent = sectionHelp[selected];
  el('search').placeholder = searchHints[selected] || '';
  for (const tab of document.querySelectorAll('[data-section]')) {
    tab.setAttribute('aria-pressed', String(tab.dataset.section === selected));
  }
  el('add').hidden = selected === 'documents' || selected === 'wheel' || selected === 'refund';
  el('add').textContent = selected === 'tickets' ? 'Tạo ticket' : 'Thêm sản phẩm';
  el('add').disabled = true;
  el('reload').disabled = true;
  el('reload').hidden = selected === 'refund';
  if (selected !== 'wheel') clearWheelPanel();
  clearRefundPanel();
  el('wheel-controls').disabled = true;
  el('filters').hidden = true;
  el('document-filter').hidden = selected !== 'documents';
  el('ticket-filter').hidden = selected !== 'tickets';
  el('count').hidden = true;
  el('empty').hidden = true;
  el('pagination').hidden = true;
  el('rows').replaceChildren();
  rows = [];
  editable = false;
  setStatus('Đang tải ' + labels[selected].toLowerCase() + '…');

  try {
    if (selected === 'refund') {
      const { mountRefundAdmin } = await import('./refund-admin.jsx');
      if (signal.aborted) return;
      const container = el('refund-admin');
      container.hidden = false;
      unmountRefund = mountRefundAdmin(container);
      setStatus('');
      return;
    }

    if (selected === 'wheel') {
      const code = el('wheel-search').elements.namedItem('code').value.trim();
      const data = await requestWheelAdmin({ p_code: code }, signal);
      if (signal.aborted) return;
      renderWheelPanel(data, code);
      el('wheel-controls').disabled = false;
      setStatus(successMessage, successMessage ? messageTone : '');
      return;
    }

    if (selected === 'tickets') {
      const data = await request(api + '?section=tickets', { headers: adminHeaders(), signal });
      if (signal.aborted) return;

      showRows(data.map((ticket) => ({
        ...ticket,
        id: ticket.ticket_code,
        title: ticket.ticket_code + ' · ' + ticket.client_name,
        issue_description: ticket.details?.issue_description || '',
      })), true, successMessage, successMessage ? 'success' : '');
      return;
    }

    const [published, remote] = await Promise.allSettled([
      readPublished(selected, signal),
      request(api, { headers: adminHeaders(), signal }),
    ]);
    if (signal.aborted) return;
    if (remote.status === 'rejected' && sessionError(remote.reason)) return;
    if (published.status === 'rejected') throw published.reason;

    if (remote.status === 'fulfilled') {
      showRows(mergeChanges(published.value, remote.value, selected), true, successMessage, successMessage ? 'success' : '');
    } else {
      showRows(published.value, false, [successMessage, 'Đang xem bản đã phát hành. Chưa tải được dữ liệu quản trị, hãy bấm Tải lại.'].filter(Boolean).join(' '), 'warning');
    }
  } catch (error) {
    if (signal.aborted || sessionError(error)) return;
    if (selected === 'refund') el('reload').hidden = false;
    const errorMessage = selected === 'refund'
      ? 'Chưa mở được bộ tính tiền hoàn. Bấm Tải lại để thử lại.'
      : selected === 'tickets'
      ? 'Chưa tải được ticket từ máy chủ. Bấm Tải lại để thử lại.'
      : selected === 'wheel' ? 'Chưa tải được vòng quay. Bấm Tải lại để thử lại.'
      : 'Chưa tải được danh mục đã phát hành. Bấm Tải lại để thử lại.';
    setStatus([successMessage, errorMessage].filter(Boolean).join(' '), 'warning');
  } finally {
    if (!signal.aborted) el('reload').disabled = false;
  }
}

document.querySelectorAll('[data-section]').forEach((button) => {
  button.onclick = () => {
    if (section === button.dataset.section) return;

    section = button.dataset.section;
    resetFilters();
    void load();
  };
});
for (const [value, text] of Object.entries(statuses)) el('ticket-status').add(new Option(text, value));
el('reload').onclick = () => load();
el('search').oninput = applyFilters;
el('collection').onchange = applyFilters;
el('ticket-status').onchange = applyFilters;
el('clear-filters').onclick = () => {
  resetFilters();
  renderRows();
  el('search').focus();
};
el('prev-page').onclick = () => goToPage(-1);
el('next-page').onclick = () => goToPage(1);
el('add').onclick = () => edit();
el('cancel').onclick = () => dialog.close();
dialog.addEventListener('cancel', (event) => { if (saving) event.preventDefault(); });

function editorFields() {
  if (section === 'wheel') return [
    { key: 'title', label: 'Tên phần quà', required: true, maxLength: 100 },
    { key: 'remaining', label: 'Số lượng còn lại', type: 'number', required: true, max: 1000000 },
  ];

  if (section === 'tickets') return [
    { key: 'client_name', label: 'Tên khách hàng', required: true },
    { key: 'contact_info', label: 'Thông tin liên hệ', required: true },
    { key: 'issue_description', label: 'Nội dung yêu cầu', tag: 'textarea' },
    { key: 'status', label: 'Trạng thái', tag: 'select' },
  ];

  const fields = [
    { key: 'title', label: 'Tên hiển thị', required: true },
    { key: 'description', label: section === 'documents' ? 'Ghi chú trên website' : 'Mô tả', tag: 'textarea' },
  ];
  if (section === 'products') fields.push({ key: 'price', label: 'Giá (₫). Nhập 0 nếu cần liên hệ', type: 'number', required: true });
  return fields;
}

function edit(row = {}) {
  if (!editable) return;

  current = { row, id: row.id || (section === 'tickets' ? 'new' : crypto.randomUUID()) };
  el('editor-title').textContent = section === 'wheel' ? 'Chỉnh sửa phần quà'
    : row.id ? 'Chỉnh sửa ' + labels[section].toLowerCase() : el('add').textContent;
  el('editor-context').textContent = row.title || '';
  el('editor-context').hidden = !row.title;
  el('editor-status').textContent = '';
  el('remove').hidden = section === 'wheel' || !row.id || Boolean(row.removed);
  el('remove').textContent = section === 'documents' ? 'Ẩn khỏi website' : section === 'tickets' ? 'Xóa ticket' : 'Xóa sản phẩm';
  el('save').textContent = row.removed ? 'Lưu và hiển thị' : row.id ? 'Lưu thay đổi' : el('add').textContent;
  el('fields').replaceChildren();

  for (const { key, label, tag = 'input', type, required = false, max, maxLength } of editorFields()) {
    const wrapper = node('label', label);
    const control = node(tag);
    control.name = key;
    control.required = required;
    if (maxLength !== undefined) control.maxLength = maxLength;
    if (key === 'status') {
      for (const [value, text] of Object.entries(statuses)) control.add(new Option(text, value));
      control.disabled = !row.id;
    }
    if (type === 'number') {
      control.type = 'number';
      control.min = '0';
      control.step = '1';
      if (max !== undefined) control.max = String(max);
    }
    control.value = row[key] ?? (key === 'status' ? 'PENDING' : key === 'price' ? '0' : '');
    wrapper.append(control);
    el('fields').append(wrapper);
  }

  dialog.showModal();
}

async function save(action) {
  if (!editable || !current || saving) return;

  const { id } = current;
  const selected = section;
  const label = current.row.title || id;
  const verb = section === 'documents' ? 'Ẩn' : 'Xóa';
  if (action === 'remove' && !confirm(verb + ' “' + label + '”?')) return;

  const content = Object.fromEntries(new FormData(el('editor')));
  if (section === 'tickets' && !content.status) content.status = 'PENDING';
  if (section === 'products') content.price = Number(content.price);
  if (section === 'documents' && action === 'remove') {
    content.title = current.row.title;
    content.description = current.row.description;
  }

  saving = true;
  for (const id of ['save', 'remove', 'cancel']) el(id).disabled = true;
  el('editor-status').textContent = 'Đang gửi thay đổi…';
  try {
    if (selected === 'wheel') {
      const data = await requestWheelAdmin({
        p_action: 'edit',
        p_id: id,
        p_title: content.title,
        p_quantity: Number(content.remaining),
        p_expected: current.row.revision,
      });
      if (data.status === 'conflict') {
        dialog.close();
        await load('Phần quà vừa thay đổi. Hãy kiểm tra lại danh sách.', 'warning');
        el('heading').focus();
        return;
      }
      if (data.status !== 'ok') {
        el('editor-status').textContent = 'Kiểm tra lại tên hoặc số lượng phần quà.';
        return;
      }
    } else {
      await request(api, {
        method: 'POST',
        headers: { ...adminHeaders(), 'Content-Type': 'application/json' },
        body: JSON.stringify({ section: selected, id, action, content }),
      });
    }
    dialog.close();
    const message = action === 'save' ? 'Đã lưu thay đổi.'
      : selected === 'documents' ? 'Đã ẩn tài liệu khỏi website.' : 'Đã xóa mục.';
    await load(message);
    if (token && section === selected) {
      const list = el(selected === 'wheel' ? 'wheel-inventory' : 'rows');
      const editButton = [...list.querySelectorAll('[data-record-id]')].find((button) => button.dataset.recordId === id);
      (editButton || el('heading')).focus();
    }
  } catch (error) {
    if (!sessionError(error)) {
      el('editor-status').textContent = error.status === 400
        ? 'Máy chủ chưa chấp nhận dữ liệu. Kiểm tra lại các trường bắt buộc.'
        : 'Chưa xác nhận được thay đổi. Hãy kiểm tra lại kết nối và danh sách trước khi gửi lại.';
    }
  } finally {
    saving = false;
    for (const id of ['save', 'remove', 'cancel']) el(id).disabled = false;
  }
}

el('editor').onsubmit = (event) => {
  event.preventDefault();
  void save('save');
};
el('remove').onclick = () => save('remove');
