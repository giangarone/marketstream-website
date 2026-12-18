import { initAurora } from './aurora.ts';

export function initPricingBilling() {
  const checkout = document.querySelector<HTMLElement>('#pricing');
  const controls = checkout?.querySelector<HTMLElement>('.nn-tab-menu');
  const monthlyButton = controls?.querySelector<HTMLButtonElement>('[aria-controls="monthly-plans"]');
  const yearlyButton = controls?.querySelector<HTMLButtonElement>('[aria-controls="yearly-plans"]');
  const monthlyPlans = checkout?.querySelector<HTMLElement>('#monthly-plans');
  const yearlyPlans = checkout?.querySelector<HTMLElement>('#yearly-plans');
  const aurora = checkout?.querySelector<HTMLCanvasElement>('.checkout-aurora');
  if (!controls || !monthlyButton || !yearlyButton || !monthlyPlans || !yearlyPlans || !aurora) return;

  const showPlans = (isYearly: boolean) => {
    monthlyPlans.hidden = isYearly;
    yearlyPlans.hidden = !isYearly;
    monthlyButton.setAttribute('aria-pressed', String(!isYearly));
    yearlyButton.setAttribute('aria-pressed', String(isYearly));

    const activePlans = isYearly ? yearlyPlans : monthlyPlans;
    if (aurora.parentElement !== activePlans) activePlans.prepend(aurora);
  };

  monthlyButton.addEventListener('click', () => showPlans(false));
  yearlyButton.addEventListener('click', () => showPlans(true));
  controls.hidden = false;
  initAurora(aurora);
}
