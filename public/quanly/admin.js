const auth = "https://bmeilrnajnsovxgizmfp.supabase.co/auth/v1";
const apikey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJtZWlscm5ham5zb3Z4Z2l6bWZwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUxMDc4NDcsImV4cCI6MjExMDY4Mzg0N30.1NtIoRQEbzOJfubx9BUdcPsvUMiiSOw0ss6XJOL1Hec";
const api = 'https://telegram-ticket-system.vercel.app/api/store-admin';

const el = (id) => document.getElementById(id);
const labels = { products: 'Sản phẩm', documents: 'Tài liệu', tickets: 'Ticket hỗ trợ' };
const collections = { guides: 'Hướng dẫn và quy tắc', courses: 'Khóa học của Patrick Tech' };
const statuses = { PENDING: 'Chờ tiếp nhận', IN_PROGRESS: 'Đang xử lý', COMPLETED: 'Hoàn thành', CANCELLED: 'Đã hủy' };
const number = new Intl.NumberFormat('vi-VN');
const collator = new Intl.Collator('vi', { numeric: true, sensitivity: 'base' });
const dialog = el('dialog');
let token;
let section = 'products';
let rows = [];
let activeLoad;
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

function endSession(message = '') {
  token = undefined;
  activeLoad?.abort();
  dialog.close();
  current = undefined;
  rows = [];
  editable = false;
  el('rows').replaceChildren();
  el('fields').replaceChildren();
  el('search').value = '';
  el('collection').value = '';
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
    el('reload').focus();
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
  if (section === 'tickets') return statuses[row.status] || row.status || '';
  if (section === 'documents') {
    return [collections[row.collection], row.path, row.removed && 'Đang ẩn'].filter(Boolean).join(' · ');
  }
  return Number(row.price) > 0 ? number.format(row.price) + ' ₫' : (row.priceText || 'Liên hệ');
}

function renderRows() {
  const query = normalize(el('search').value);
  const collection = el('collection').value;
  const filtered = rows.filter((row) => {
    if (section === 'documents' && collection && row.collection !== collection) return false;
    return !query || normalize([row.title, row.id, row.path, collections[row.collection], metaFor(row)].filter(Boolean).join(' ')).includes(query);
  });
  const fragment = document.createDocumentFragment();

  for (const row of filtered) {
    const item = node('li', undefined, 'record');
    const details = node('div', undefined, 'record-text');
    details.append(node('strong', row.title || String(row.id)), node('small', metaFor(row)));
    item.append(details);
    if (editable) {
      const action = node('button', 'Chỉnh sửa', 'button secondary');
      action.type = 'button';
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
  el('empty').hidden = filtered.length > 0;
  el('empty').textContent = rows.length ? 'Không có mục nào khớp bộ lọc.' : 'Chưa có dữ liệu trong mục này.';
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

function sessionError(error) {
  if (error.status !== 401 && error.status !== 403) return false;
  endSession(error.status === 401 ? 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.' : 'Tài khoản này không còn quyền quản trị.');
  return true;
}

async function load() {
  if (!token) return;
  activeLoad?.abort();
  const controller = new AbortController();
  activeLoad = controller;
  const selected = section;
  const { signal } = controller;

  el('heading').textContent = labels[selected];
  for (const tab of document.querySelectorAll('[data-section]')) {
    tab.setAttribute('aria-pressed', String(tab.dataset.section === selected));
  }
  el('add').hidden = selected === 'documents';
  el('add').disabled = true;
  el('reload').disabled = true;
  el('filters').hidden = true;
  el('document-filter').hidden = selected !== 'documents';
  el('count').hidden = true;
  el('empty').hidden = true;
  el('rows').replaceChildren();
  rows = [];
  editable = false;
  setStatus('Đang tải ' + labels[selected].toLowerCase() + '…');

  try {
    if (selected === 'tickets') {
      const data = await request(api + '?section=tickets', { headers: adminHeaders(), signal });
      if (signal.aborted) return;

      showRows(data.map((ticket) => ({
        ...ticket,
        id: ticket.ticket_code,
        title: ticket.ticket_code + ' · ' + ticket.client_name,
        issue_description: ticket.details?.issue_description || '',
      })), true, 'Đã kết nối dịch vụ quản trị.');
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
      showRows(mergeChanges(published.value, remote.value, selected), true, 'Đã kết nối dịch vụ quản trị.');
    } else {
      showRows(published.value, false, 'Đang xem bản đã phát hành. Dịch vụ quản trị chưa kết nối được nên chưa thể lưu thay đổi.', 'warning');
    }
  } catch (error) {
    if (signal.aborted || sessionError(error)) return;
    setStatus(selected === 'tickets'
      ? 'Chưa tải được ticket từ máy chủ. Bấm Tải lại để thử lại.'
      : 'Chưa tải được danh mục đã phát hành. Bấm Tải lại để thử lại.', 'warning');
  } finally {
    if (!signal.aborted) el('reload').disabled = false;
  }
}

document.querySelectorAll('[data-section]').forEach((button) => {
  button.onclick = () => {
    if (section === button.dataset.section) return;

    section = button.dataset.section;
    el('search').value = '';
    el('collection').value = '';
    void load();
  };
});
el('reload').onclick = () => load();
el('search').oninput = renderRows;
el('collection').onchange = renderRows;
el('add').onclick = () => edit();
el('cancel').onclick = () => dialog.close();
dialog.addEventListener('cancel', (event) => { if (saving) event.preventDefault(); });

function editorFields() {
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
  el('editor-title').textContent = row.id ? 'Chỉnh sửa ' + labels[section].toLowerCase() : 'Thêm ' + labels[section].toLowerCase();
  el('editor-status').textContent = '';
  el('remove').hidden = !row.id || Boolean(row.removed);
  el('remove').textContent = section === 'documents' ? 'Ẩn khỏi website' : 'Xóa';
  el('save').textContent = row.removed ? 'Lưu và hiển thị' : 'Lưu';
  el('fields').replaceChildren();

  for (const { key, label, tag = 'input', type, required = false } of editorFields()) {
    const wrapper = node('label', label);
    const control = node(tag);
    control.name = key;
    control.required = required;
    if (key === 'status') {
      for (const [value, text] of Object.entries(statuses)) control.add(new Option(text, value));
      control.disabled = !row.id;
    }
    if (type === 'number') {
      control.type = 'number';
      control.min = '0';
      control.step = '1';
    }
    control.value = row[key] ?? (key === 'status' ? 'PENDING' : key === 'price' ? '0' : '');
    wrapper.append(control);
    el('fields').append(wrapper);
  }

  dialog.showModal();
}

async function save(action) {
  if (!editable || !current || saving) return;

  const label = current.row.title || current.id;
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
    await request(api, {
      method: 'POST',
      headers: { ...adminHeaders(), 'Content-Type': 'application/json' },
      body: JSON.stringify({ section, id: current.id, action, content }),
    });
    dialog.close();
    await load();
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
