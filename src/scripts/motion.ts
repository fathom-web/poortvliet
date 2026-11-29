const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const progress = document.querySelector<HTMLElement>('.progress');
const picture = document.querySelector<HTMLElement>('.hero-picture');
let pending = false;

function update() {
  const distance = document.documentElement.scrollHeight - innerHeight;
  progress?.style.setProperty('transform', 'scaleX(' + (distance > 0 ? Math.min(1, Math.max(0, scrollY / distance)) : 0) + ')');
  picture?.style.setProperty('--shift', reduced.matches ? '0px' : Math.min(scrollY * .055, 18) + 'px');
  pending = false;
}
function schedule() {
  if (!pending) {
    pending = true;
    requestAnimationFrame(update);
  }
}
window.addEventListener('scroll', schedule, {passive:true});
window.addEventListener('resize', schedule);
reduced.addEventListener('change', () => {
  if (reduced.matches) document.getAnimations().forEach(animation => animation.cancel());
  schedule();
});
update();
