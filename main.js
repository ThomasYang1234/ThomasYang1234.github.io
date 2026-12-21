const links = [...document.querySelectorAll('nav a')];
const blocks = links.map(link => document.querySelector(link.hash));
function highlight() {
  let current = blocks.filter(el => el.getBoundingClientRect().top <= 54).length - 1;
  if (window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    const target = document.getElementById(location.hash.slice(1));
    const index = blocks.findIndex(section => section.contains(target));
    current = index >= 0 && blocks[index].getBoundingClientRect().top >= 0 ? index : blocks.length - 1;
  }
  links.forEach((link, i) => {
    if (i === Math.max(0, current)) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
['scroll','resize','hashchange','load'].forEach(event => addEventListener(event,highlight,{passive:true}));
highlight();
