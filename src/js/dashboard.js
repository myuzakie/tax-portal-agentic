addEventListener('keydown', (event) => {
  if (event.ctrlKey && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    document.querySelector('.search input').focus();
  }
});
const track = document.querySelector('.track');
const tabs = [...document.querySelectorAll('.tab')];
let current = 0;
function show(index) {
  current = (index + track.children.length) % track.children.length;
  track.style.transform = `translateX(calc(${-current} * (100% - 84px)))`;
  [...track.children].forEach((slide, i) => slide.classList.toggle('on', i === current));
  // Restart the 5s progress bar, which is the autoplay timer.
  const bar = tabs[0].querySelector('.progress');
  bar.style.animation = 'none';
  bar.offsetWidth;
  bar.style.animation = '';
}
function open(tab) {
  for (const other of tabs) other.setAttribute('aria-pressed', other === tab);
  const panel = tab.dataset.panel;
  document.querySelector('.slider').hidden = panel !== 'slider';
  document.querySelector('.help').hidden = panel !== 'help';
  if (panel === 'slider') show(0);
}
document.querySelector('.prev').addEventListener('click', () => show(current - 1));
document.querySelector('.next').addEventListener('click', () => show(current + 1));
for (const tab of tabs) tab.addEventListener('click', () => open(tab));
// Only the announcement tab animates; hovering pauses it, reduced motion disables it.
document.querySelector('.tabs').addEventListener('animationend', () => show(current + 1));
show(0);

// Dropdowns: <details name="menu"> already keeps one open; add positioning, outside click and Escape.
const header = document.querySelector('.top');
const menus = [...header.querySelectorAll('details')];
for (const menu of header.querySelectorAll('nav details')) {
  menu.addEventListener('toggle', () => {
    if (!menu.open) return;
    const panel = menu.querySelector('.mega');
    const left = Math.max(0, Math.min(menu.offsetLeft, header.clientWidth - panel.offsetWidth));
    panel.style.left = `${left}px`;
    panel.style.setProperty('--caret', `${menu.offsetLeft - left + 28}px`);
  });
}
const closeMenus = (except) => menus.forEach((menu) => { if (menu !== except) menu.open = false; });
addEventListener('click', (event) => {
  const inside = event.target.closest('details');
  closeMenus(event.target.closest('.mega a') ? null : inside);
});
addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  const open = menus.find((menu) => menu.open);
  if (open) { closeMenus(); open.querySelector('summary').focus(); }
});

// Detail view: #portal/<slug>. The sidebar is built from the Portal Saya dropdown, so items live in one place.
const home = document.querySelector('main.shell');
const detail = document.querySelector('.detail');
const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
for (const section of header.querySelectorAll('[data-menu="portal"] section')) {
  for (const link of section.querySelectorAll('a')) link.href = `#portal/${slug(link.textContent)}`;
  const group = document.createElement('details');
  group.open = true;
  const summary = document.createElement('summary');
  summary.textContent = section.querySelector('h2').textContent;
  group.append(summary, ...[...section.querySelectorAll('a')].map((link) => link.cloneNode(true)));
  detail.querySelector('.side nav').append(group);
}
const sideLinks = [...detail.querySelectorAll('.side a')];
function route() {
  // Other hashes (#belum) leave the current view alone.
  if (location.hash && !location.hash.startsWith('#portal/')) return;
  const current = sideLinks.find((link) => link.getAttribute('href') === location.hash);
  home.hidden = Boolean(current);
  detail.hidden = !current;
  if (!current) return;
  for (const link of sideLinks) link.toggleAttribute('aria-current', link === current);
  current.setAttribute('aria-current', 'page');
  const title = current.textContent;
  detail.querySelector('h1').textContent = title;
  detail.querySelector('.crumbs span').textContent = title;
  const isDocs = location.hash === '#portal/dokumen-saya';
  detail.querySelector('.docs').hidden = !isDocs;
  detail.querySelector('.empty').hidden = isDocs;
  scrollTo(0, 0);
}
addEventListener('hashchange', route);
route();
