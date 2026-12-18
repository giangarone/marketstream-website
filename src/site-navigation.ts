import { setupAccountDialog } from './account-dialog.ts';

export function setupSiteNavigation() {
  const menuButton = document.querySelector<HTMLButtonElement>('.menu-toggle')!;
  const mobileMenu = document.querySelector<HTMLElement>('#mobile-navigation')!;
  const accountDialog = setupAccountDialog();

  function setMenu(open: boolean) {
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    mobileMenu.hidden = !open;
  }

  menuButton.addEventListener('click', () => setMenu(mobileMenu.hidden));
  mobileMenu.addEventListener('click', event => {
    if ((event.target as HTMLElement).closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !mobileMenu.hidden && !accountDialog.open) {
      setMenu(false);
      menuButton.focus();
    }
  });
  document.addEventListener('click', event => {
    const target = event.target as HTMLElement;
    if (!mobileMenu.hidden && !target.closest('.site-header') && !accountDialog.contains(target)) setMenu(false);
  });
  window.matchMedia('(min-width: 851px)').addEventListener('change', event => {
    if (event.matches) setMenu(false);
  });

  document.querySelector('#copyright-year')!.textContent = String(new Date().getFullYear());
}
