import { initializeApp } from 'firebase/app';
import {
  connectAuthEmulator, createUserWithEmailAndPassword, getAuth, GoogleAuthProvider, onAuthStateChanged,
  sendEmailVerification, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut,
} from 'firebase/auth';
import { cleanCatalogProduct, isOutOfStock, preorderLabel } from './catalog-text.js';
import './preorder.css';
import { setupPayments } from './preorder-payments.js';
import { mountTrial } from './preorder-trial.js';

if (new URLSearchParams(location.search).get('thu') === '1') {
  mountTrial();
} else {
const auth = getAuth(initializeApp({
  apiKey: 'AIzaSyCLMV533rQEdY8Bm6WUm-H8b4gq22cB-MM',
  authDomain: 'patrick-tech-store.firebaseapp.com',
  projectId: 'patrick-tech-store',
  appId: '1:860525358451:web:1f363eeb03cbd4d0306906',
}));
auth.languageCode = 'vi';
const emulator = import.meta.env.DEV && import.meta.env.VITE_PREORDER_AUTH_EMULATOR;
if (emulator) connectAuthEmulator(auth, emulator, { disableWarnings: true });
const endpoint = (import.meta.env.DEV && import.meta.env.VITE_PREORDER_CATALOG_API)
  || 'https://patrick-tech-preorder-auth.vercel.app/api/catalog';
const returnPage = { url: 'https://patricktechmedia.store/dattruoc/' };
const format = new Intl.NumberFormat('vi-VN');
const $ = id => document.getElementById(id);
const email = $('email');
const password = $('password');
const form = $('email-form');
const status = $('account-status');
const productList = $('products');
const filter = $('group');
const search = $('search');
const catalogStatus = $('catalog-status');
const detail = $('product-detail');
const payments = setupPayments(() => auth.currentUser);
const sortVietnamese = new Intl.Collator('vi');
const authButtons = document.querySelectorAll('#auth-panel button, #verify-panel button, #logout');
const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: 'select_account' });
let registration = false;
let busy = false;
let products = [];
let activeRequest;

function announce(message = '') {
  status.textContent = message;
  status.hidden = !message;
}

function errorMessage(error) {
  switch (error.code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Email hoặc mật khẩu chưa đúng.';
    case 'auth/email-already-in-use':
    case 'auth/account-exists-with-different-credential':
      return 'Vui lòng đăng nhập bằng phương thức bạn đã dùng với email này.';
    case 'auth/weak-password':
    case 'auth/password-does-not-meet-requirements':
      return 'Mật khẩu cần ít nhất 12 ký tự.';
    case 'auth/popup-blocked':
    case 'auth/operation-not-supported-in-this-environment':
      return 'Hãy mở link bằng Chrome hoặc Safari để dùng Google, hoặc đăng nhập bằng email.';
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return 'Bạn có thể chọn lại tài khoản Google khi sẵn sàng.';
    case 'auth/too-many-requests':
      return 'Có quá nhiều lần thử. Bạn vui lòng thử lại sau.';
    default:
      return 'Không thể hoàn tất thao tác. Vui lòng thử lại.';
  }
}

async function run(action) {
  if (busy) return;
  busy = true;
  authButtons.forEach(button => { button.disabled = true; });
  announce();
  try {
    await action();
  } catch (error) {
    announce(errorMessage(error));
  } finally {
    busy = false;
    authButtons.forEach(button => { button.disabled = false; });
  }
}

function setRegistrationMode(value) {
  registration = value;
  password.autocomplete = value ? 'new-password' : 'current-password';
  password.minLength = value ? 12 : 1;
  $('email-submit').textContent = value ? 'Tạo tài khoản' : 'Đăng nhập';
  $('switch-mode').textContent = value ? 'Đã có tài khoản? Đăng nhập' : 'Đăng ký tài khoản';
  $('reset').hidden = value;
}

function normalized(value) {
  return value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('đ', 'd').trim();
}

function priceOf(product) {
  if (product.price && !isOutOfStock(product.priceText)) return format.format(product.price) + 'đ';
  return product.priceText || 'Liên hệ';
}

function stockOf(product) {
  if (isOutOfStock(product.priceText) || product.availability === 'out_of_stock') return 'Tạm hết hàng';
  return preorderLabel(product) || (product.availability === 'available' ? 'Còn hàng' : 'Shop xác nhận tình trạng hàng');
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function openDetail(product) {
  $('detail-title').textContent = product.title;
  $('detail-stock').textContent = stockOf(product);
  $('detail-price').textContent = priceOf(product);
  $('detail-description').textContent = product.description;
  $('detail-description').hidden = !product.description;
  const photo = $('detail-photo');
  photo.hidden = !product.image;
  if (product.image) photo.src = product.image;
  else photo.removeAttribute('src');
  payments?.product(product, !isOutOfStock(product.priceText) && product.availability !== 'out_of_stock');
  detail.showModal();
}

function renderProducts() {
  const query = normalized(search.value);
  const visible = products.filter(product =>
    (!filter.value || product.group === filter.value) && (!query || normalized(product.title).includes(query))
  );
  catalogStatus.textContent = visible.length ? visible.length + ' sản phẩm' : 'Không tìm thấy sản phẩm.';
  productList.replaceChildren(...visible.map(product => {
    const item = element('li');
    const button = element('button', 'product');
    button.type = 'button';
    const thumb = element('span', 'thumb');
    thumb.setAttribute('aria-hidden', 'true');
    if (product.image) {
      const photo = document.createElement('img');
      photo.src = product.image;
      photo.alt = '';
      photo.loading = 'lazy';
      photo.addEventListener('error', () => photo.remove(), { once: true });
      thumb.append(photo);
    }
    const content = element('span');
    content.append(element('span', 'product-title', product.title),
      element('span', 'price', priceOf(product)), element('span', 'product-status', stockOf(product)));
    button.append(thumb, content);
    button.addEventListener('click', () => openDetail(product));
    item.append(button);
    return item;
  }));
}

async function loadCatalog(user) {
  activeRequest?.abort();
  const controller = new AbortController();
  activeRequest = controller;
  $('retry').hidden = true;
  catalogStatus.textContent = 'Đang tải danh mục…';
  try {
    const token = await user.getIdToken();
    const response = await fetch(endpoint, {
      headers: { Authorization: 'Bearer ' + token },
      signal: controller.signal,
      cache: 'no-store',
    });
    if (!response.ok) throw new Error('Catalog unavailable');
    const result = await response.json();
    if (controller.signal.aborted || auth.currentUser !== user) return;
    products = result.products.map(cleanCatalogProduct);
    const selected = filter.value;
    const groups = [...new Set(products.map(product => product.group))].sort(sortVietnamese.compare);
    filter.replaceChildren(new Option('Tất cả nhóm', ''), ...groups.map(group => new Option(group, group)));
    filter.value = groups.includes(selected) ? selected : '';
    renderProducts();
  } catch {
    if (controller.signal.aborted) return;
    catalogStatus.textContent = 'Chưa tải được danh mục. Vui lòng thử lại.';
    $('retry').hidden = false;
  }
}

function showSession(user) {
  activeRequest?.abort();
  if (detail.open) detail.close();
  products = [];
  productList.replaceChildren();
  $('startup-status').hidden = true;
  $('auth-panel').hidden = Boolean(user);
  $('verify-panel').hidden = !user || user.emailVerified;
  $('catalog-panel').hidden = !user?.emailVerified;
  $('logout').hidden = !user;
  $('verify-email').textContent = user?.email || '';
  payments?.session(user);
  if (user?.emailVerified) {
    announce();
    void loadCatalog(user);
  }
}

form.addEventListener('submit', event => {
  event.preventDefault();
  void run(async () => {
    const address = email.value.trim();
    const value = password.value;
    password.value = '';
    if (registration) {
      const { user } = await createUserWithEmailAndPassword(auth, address, value);
      await sendEmailVerification(user, returnPage);
      announce('Đã gửi thư xác minh. Vui lòng kiểm tra cả thư rác.');
    } else {
      await signInWithEmailAndPassword(auth, address, value);
    }
  });
});

$('switch-mode').addEventListener('click', () => {
  setRegistrationMode(!registration);
  announce(registration ? 'Chọn mật khẩu có ít nhất 12 ký tự.' : '');
  email.focus();
});
$('google-signin').addEventListener('click', () => void run(() => signInWithPopup(auth, provider)));
$('reset').addEventListener('click', () => void run(async () => {
  if (!email.reportValidity()) return;
  try {
    await sendPasswordResetEmail(auth, email.value.trim(), returnPage);
  } catch (error) {
    if (error.code !== 'auth/user-not-found') throw error;
  }
  announce('Nếu email đã đăng ký, bạn sẽ nhận được thư đặt lại mật khẩu.');
}));
$('verify-resend').addEventListener('click', () => void run(async () => {
  if (!auth.currentUser) return;
  await sendEmailVerification(auth.currentUser, returnPage);
  announce('Đã gửi thư xác minh. Vui lòng kiểm tra cả thư rác.');
}));
$('verify-refresh').addEventListener('click', () => void run(async () => {
  const user = auth.currentUser;
  if (!user) return;
  await user.reload();
  if (!user.emailVerified) {
    announce('Email chưa được xác minh. Hãy mở liên kết trong thư rồi thử lại.');
    return;
  }
  await user.getIdToken(true);
  showSession(auth.currentUser);
}));
$('logout').addEventListener('click', () => void run(async () => {
  await signOut(auth);
  search.value = '';
  filter.value = '';
  setRegistrationMode(false);
}));
$('retry').addEventListener('click', () => {
  if (auth.currentUser?.emailVerified) void loadCatalog(auth.currentUser);
});
search.addEventListener('input', renderProducts);
filter.addEventListener('change', renderProducts);
$('detail-photo').addEventListener('error', event => { event.currentTarget.hidden = true; });
$('close-detail').addEventListener('click', () => detail.close());
onAuthStateChanged(auth, showSession);
}
