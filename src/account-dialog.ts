export function setupAccountDialog() {
  const dialog = document.createElement('dialog');
  dialog.id = 'account-dialog';
  dialog.className = 'account-dialog';
  dialog.setAttribute('closedby', 'any');
  dialog.innerHTML = `
    <img class="account-dialog-brand" src="${import.meta.env.BASE_URL}assets/marketstream-logo.svg" alt="MarketStream" width="1897" height="208" />
    <form method="dialog">
      <button class="account-dialog-close" type="submit" aria-label="Close account dialog">×</button>
    </form>
    <div data-account-view="chooser" hidden>
      <h2 id="account-chooser-title" tabindex="-1">Get started with MarketStream</h2>
      <button class="button button-primary account-dialog-action" type="button" data-account-handoff="signin" disabled>Sign in with ChartPrime</button>
      <p>New to MarketStream? <button class="account-dialog-switch" type="button" data-account-switch="signup">Create a free account</button></p>
    </div>
    <div data-account-view="signup" hidden>
      <h2 id="account-signup-title" tabindex="-1">Create your free account</h2>
      <p>Chart crypto, forex, futures, and US stocks with MarketStream Free.</p>
      <button class="button button-primary account-dialog-action" type="button" data-account-handoff="signup" disabled>Create a free account</button>
      <p>Already have a ChartPrime account? <button class="account-dialog-switch" type="button" data-account-switch="chooser">Sign in</button></p>
    </div>`;
  document.body.append(dialog);

  const openers = [...document.querySelectorAll<HTMLButtonElement>('[data-account-open]')];
  const views = [...dialog.querySelectorAll<HTMLElement>('[data-account-view]')];
  let opener: HTMLButtonElement | undefined;

  function showView(name: string | undefined) {
    const nextView = views.find(view => view.dataset.accountView === name);
    const heading = nextView?.querySelector('h2');
    if (!heading) return;

    for (const view of views) view.hidden = view !== nextView;
    dialog.setAttribute('aria-labelledby', heading.id);
    if (!dialog.open) dialog.showModal();
    heading.focus({ preventScroll: true });
  }

  for (const button of openers) {
    button.addEventListener('click', () => {
      opener = button;
      showView(button.dataset.accountOpen);
    });
  }

  for (const button of dialog.querySelectorAll<HTMLButtonElement>('[data-account-switch]')) {
    button.addEventListener('click', () => showView(button.dataset.accountSwitch));
  }

  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;

    const controls = [...dialog.querySelectorAll<HTMLElement>('button:not(:disabled), a[href]')]
      .filter(control => control.getClientRects().length > 0);
    const first = controls[0];
    const last = controls.at(-1);
    if (document.activeElement !== (event.shiftKey ? first : last)) return;

    event.preventDefault();
    (event.shiftKey ? last : first)?.focus();
  });

  dialog.addEventListener('close', () => {
    const visibleOpener = opener?.getClientRects().length ? opener : openers.find(button =>
      button.dataset.accountOpen === opener?.dataset.accountOpen && button.getClientRects().length > 0);
    const focusTarget = visibleOpener ?? document.querySelector<HTMLElement>('.menu-toggle');
    focusTarget?.focus({ preventScroll: true });
    opener = undefined;
  });

  return dialog;
}
