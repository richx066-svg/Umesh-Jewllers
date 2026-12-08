const logoButton = document.getElementById('logoButton');
const menu = document.getElementById('menu');
const flying = document.getElementById('flyingEmblem');
const hero = document.querySelector('.hero');

function toggleMenu(force) {
  const open = typeof force === 'boolean' ? force : !menu.classList.contains('open');
  menu.classList.toggle('open', open);
  menu.setAttribute('aria-hidden', String(!open));
  logoButton.setAttribute('aria-expanded', String(open));
}
logoButton.addEventListener('click', () => toggleMenu());
document.addEventListener('click', e => {
  if (!menu.contains(e.target) && !logoButton.contains(e.target)) toggleMenu(false);
});
document.getElementById('contactLink').addEventListener('click', () => toggleMenu(false));
document.getElementById('whatsappLink').addEventListener('click', () => toggleMenu(false));
document.getElementById('instagramLink').addEventListener('click', () => toggleMenu(false));

let ticking = false;
function updateEmblem() {
  document.getElementById("siteNav").classList.toggle("scrolled", window.scrollY >= window.innerHeight * .76);
  const rect = hero.getBoundingClientRect();
  const progress = Math.max(0, Math.min(1, -rect.top / (window.innerHeight * 0.72)));
  const navRect = logoButton.getBoundingClientRect();
  const startX = window.innerWidth * 0.5;
  const startY = window.innerHeight * (window.innerWidth <= 600 ? 0.21 : 0.22);
  const endX = navRect.left + navRect.width / 2;
  const endY = navRect.top + navRect.height / 2;
  const eased = progress * progress * (3 - 2 * progress);
  const x = startX + (endX - startX) * eased;
  const y = startY + (endY - startY) * eased;
  const size = (window.innerWidth <= 600 ? 112 : Math.min(164, window.innerWidth * .13)) * (1 - eased) + 48 * eased;
  flying.style.left = x + 'px';
  flying.style.top = y + 'px';
  flying.style.width = size + 'px';
  const travelOpacity = Math.min(1, progress * 2.6) * (1 - Math.max(0, (progress - .94) / .06));
  flying.style.opacity = String(travelOpacity);
  logoButton.style.opacity = String(Math.max(0, Math.min(1, (progress - .88) / .12)));
  logoButton.style.pointerEvents = progress > .96 ? 'auto' : 'none';
  logoButton.tabIndex = progress > .96 ? 0 : -1;
  if (progress <= .96) toggleMenu(false);
  flying.style.transform = 'translate(-50%,-50%) scale(' + (0.94 + .06 * eased) + ')';
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) { requestAnimationFrame(updateEmblem); ticking = true; }
}, {passive:true});
window.addEventListener('resize', updateEmblem);
updateEmblem();
