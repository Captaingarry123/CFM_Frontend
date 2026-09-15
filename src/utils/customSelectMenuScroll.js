/**
 * Keep wheel / touch scroll inside custom dropdown menus instead of bubbling
 * to the page or modal scroll container.
 */
export const bindCustomSelectMenuScroll = (menu) => {
  if (!menu || menu.dataset.scrollBound === 'true') return;
  menu.dataset.scrollBound = 'true';

  menu.addEventListener('mousedown', (event) => event.stopPropagation());
  menu.addEventListener('click', (event) => event.stopPropagation());
  menu.addEventListener('touchstart', (event) => event.stopPropagation(), { passive: true });
  menu.addEventListener('scroll', (event) => event.stopPropagation(), { passive: true });
  menu.addEventListener(
    'wheel',
    (event) => {
      event.stopPropagation();
      const maxScroll = menu.scrollHeight - menu.clientHeight;
      if (maxScroll <= 0) return;

      const next = menu.scrollTop + event.deltaY;
      if (next > 0 && next < maxScroll) {
        event.preventDefault();
        menu.scrollTop = next;
        return;
      }
      if (next <= 0) {
        event.preventDefault();
        menu.scrollTop = 0;
        return;
      }
      if (next >= maxScroll) {
        event.preventDefault();
        menu.scrollTop = maxScroll;
      }
    },
    { passive: false }
  );
};
