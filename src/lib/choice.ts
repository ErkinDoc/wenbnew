/** Anchor of the "what troubles you most" block (ComplaintChoice). */
export const CHOICE_ID = 'vyber';

export function scrollToChoice() {
  document.getElementById(CHOICE_ID)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
