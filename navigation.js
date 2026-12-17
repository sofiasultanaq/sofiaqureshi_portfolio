const trigger = document.querySelector('nav button');
const list = document.getElementById('project-list');
function toggleProjects(open) {
  trigger.setAttribute('aria-expanded', String(open));
  list.hidden = !open;
}
trigger.addEventListener('click', () => toggleProjects(list.hidden));
document.addEventListener('keydown', event => {
  if(event.key === 'Escape' && !list.hidden) {
    toggleProjects(false);
    trigger.focus();
  }
});
function dismiss(event) {
  if (!trigger.contains(event.target) && !list.contains(event.target)) toggleProjects(false);
}
document.addEventListener('click', dismiss);
document.addEventListener('focusin', dismiss);
list.addEventListener('click', () => toggleProjects(false));
window.addEventListener('pageshow', () => toggleProjects(false));
