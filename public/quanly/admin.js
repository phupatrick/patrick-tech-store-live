const auth = "https://bmeilrnajnsovxgizmfp.supabase.co/auth/v1";
const apikey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJtZWlscm5ham5zb3Z4Z2l6bWZwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUxMDc4NDcsImV4cCI6MjExMDY4Mzg0N30.1NtIoRQEbzOJfubx9BUdcPsvUMiiSOw0ss6XJOL1Hec";
const api = 'https://telegram-ticket-system.vercel.app/api/store-admin';
const el = id => document.getElementById(id);
let token, section = 'products', current;
const labels = {products:'Sản phẩm', documents:'Tài liệu', tickets:'Ticket hỗ trợ'};
const say = message => {el('status').textContent = message;};
async function request(url, options) {
  const res = await fetch(url,{...options,signal:AbortSignal.timeout(12000)});
  if (!res.ok) {
    const error = Error(res.status === 401 ? 'Phiên đăng nhập đã hết hạn.' : 'Dịch vụ chưa sẵn sàng (HTTP '+res.status+').');
    error.status = res.status;
    throw error;
  }
  return res.json();
}
el('login').onsubmit = async event => {
  event.preventDefault(); say('Đang xác thực…');
  try {
    const data = await request(auth+'/token?grant_type=password',{method:'POST',headers:{apikey,'Content-Type':'application/json'},body:JSON.stringify({email:'store-admin@patricktechmedia.store',password:el('password').value})});
    if (data.user.app_metadata?.store_role !== 'storefront_admin') throw Error();
    token=data.access_token; el('password').value=''; el('panel').hidden=false;el('login').hidden=true;await load();
  } catch {say('Chưa đăng nhập được. Kiểm tra mật khẩu và kết nối.');}
};
el('logout').onclick=async()=>{const old=token;token=null;location.replace('/quanly/');fetch(auth+'/logout?scope=local',{method:'POST',headers:{apikey,Authorization:'Bearer '+old},keepalive:true}).catch(()=>{});};
const headers=()=>({Authorization:'Bearer '+token,'Content-Type':'application/json'});
let generation=0;
function renderRows(rows, editable) {
  for (const row of rows) {
    const li = document.createElement('li');
    if (editable) {
      const button = document.createElement('button');
      button.textContent = row.title;
      button.onclick = () => edit(row);
      li.append(button);
    } else {
      li.textContent = row.title;
    }
    el('rows').append(li);
  }
}

async function load() {
  const attempt = ++generation;
  const selectedSection = section;
  el('editor').hidden = true;
  el('add').disabled = true;
  el('rows').replaceChildren();
  el('heading').textContent = labels[selectedSection];
  say('Đang tải…');

  try {
    let rows;
    if (selectedSection === 'tickets') {
      const tickets = await request(api+'?section=tickets',{headers:headers()});
      rows = tickets.map(ticket => ({
        ...ticket,
        id: ticket.ticket_code,
        title: ticket.ticket_code + ' · ' + ticket.client_name,
        issue_description: ticket.details?.issue_description || ''
      }));
    } else {
      const products = selectedSection === 'products';
      const [base, changes] = await Promise.all([
        request(products ? '/catalog.json' : '/library.json'),
        request(api,{headers:headers()})
      ]);
      const items = products ? base.products : base.map(course => ({
        id: course.category, title: course.vi, description: course.viText
      }));
      const byId = new Map(items.map(item => [String(item.id), item]));
      for (const row of changes) {
        if (row.section !== selectedSection) continue;
        if (row.removed) byId.delete(row.id);
        else byId.set(row.id, {...byId.get(row.id), ...row.content, id: row.id});
      }
      rows = [...byId.values()];
    }

    if (attempt !== generation) return;
    renderRows(rows, true);
    say(rows.length+' mục');
    el('add').disabled = false;
  } catch (error) {
    if (attempt !== generation) return;
    if (selectedSection === 'documents' && error.status === 402) {
      try {
        const published = await request('/library.json');
        if (attempt !== generation) return;
        renderRows(published.map(course => ({ title: course.vi })), false);
        say('Đang xem học liệu từ bản phát hành gần nhất. Dịch vụ lưu trên máy chủ đang tạm ngưng.');
      } catch {
        if (attempt === generation) say('Không tải được bản học liệu dự phòng.');
      }
      return;
    }
    say('Không tải được dữ liệu. '+error.message);
  }
}
document.querySelectorAll('[data-section]').forEach(b=>b.onclick=()=>{section=b.dataset.section;load();});
function edit(row={}) {
  current=row;const area=el('fields');area.replaceChildren();el('remove').hidden=!row.id;
  const fields=section==='tickets'?[['client_name','Tên khách'],['contact_info','Thông tin liên hệ'],['issue_description','Nội dung'],['status','Trạng thái']]:[['title','Tên'],['description','Nội dung'],...(section==='products'?[['price','Giá (VND, nhập 0 nếu cần liên hệ)']]:[])];
  for(const [key,title] of fields){const label=document.createElement('label');label.textContent=title;const field=document.createElement(key==='status'?'select':['description','issue_description'].includes(key)?'textarea':'input');if(key==='status'){for(const [v,t] of Object.entries({PENDING:'Chờ tiếp nhận',IN_PROGRESS:'Đang xử lý',COMPLETED:'Hoàn thành',CANCELLED:'Đã hủy'}))field.add(new Option(t,v));field.disabled=!row.id;}
    if(key==='price'){field.type='number';field.min='0';field.step='1';}
    field.name=key;field.required=['title','client_name','contact_info','price'].includes(key);field.value=row[key]??(key==='status'?'PENDING':'');label.append(field);area.append(label);}
  el('editor').hidden=false;area.querySelector('input')?.focus();
}
el('add').onclick=()=>edit();el('cancel').onclick=()=>{el('editor').hidden=true;};
let saving=false;
async function save(action){
  if(saving)return;
  if(action==='remove'&&!confirm('Xóa '+current.title+'?'))return;
  saving=true;
  try{const content=Object.fromEntries(new FormData(el('editor')));if(section==='tickets'&&!content.status)content.status='PENDING';
    if(section==='products')content.price=Number(content.price);
    await request(api,{method:'POST',headers:headers(),body:JSON.stringify({section,id:current.id || (section==='tickets'?'new':crypto.randomUUID()),action,content})});await load();
  }catch(error){say(error.message);}finally{saving=false;}
}
el('editor').onsubmit=e=>{e.preventDefault();save('save');};el('remove').onclick=()=>save('remove');
