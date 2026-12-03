// Aaron Lewis theme for the Rivet signup widget (see rivetBase.ts for the token
// list). Values are the original EmailSignup form's, as measured by the
// evaluation harness (client-sites/_rivet-eval, baseline/aaron.json):
//   labels   visible, minion-pro 12px medium, uppercase, 0.15em, ink-muted, 8px gap
//   fields   underline only (1px ink-muted/40, ink/60 on hover, accent on focus
//            and error), transparent, 41px, minion-pro 16px ink, no placeholders
//   layout   1 column with 24px gaps; 3 columns with 32px gaps from 1024px
//            (first, last, email / zip, phone, country)
//   button   outline: 1px ink, 2px radius, minion-pro 14px medium uppercase,
//            fills accent on hover; full width, right-aligned auto from 1024px
//   consent  ink-muted/70 12px, left aligned, ink-muted underlined links, 32px below

const INK = "#BCB2A5";
const INK_MUTED = "#8A8075";
const ACCENT = "#B63D35";

export const RIVET_THEME_CSS = /* css */ `
:host {
  --dw-font: var(--font-body, "minion-pro", serif);
  --dw-font-display: var(--font-display, "powell", sans-serif);

  --dw-cols: minmax(0, 1fr);
  --dw-gap-x: 24px;
  --dw-gap-y: 24px;
  --dw-order-zip: 4;
  --dw-order-phone: 5;

  --dw-label-font: var(--dw-font);
  --dw-label-size: 12px;
  --dw-label-weight: 500;
  --dw-label-transform: uppercase;
  --dw-label-tracking: 0.15em;
  --dw-label-color: ${INK_MUTED};
  --dw-label-gap: 8px;
  --dw-label-lh: 16px;

  --dw-field-height: 41px;
  --dw-field-bg: transparent;
  --dw-field-border: rgb(138 128 117 / 0.4);
  --dw-field-border-width: 0 0 1px 0;
  --dw-field-radius: 0;
  --dw-field-pad-x: 0px;
  --dw-field-size: 16px;
  --dw-field-weight: 400;
  --dw-field-text: ${INK};
  --dw-placeholder: rgb(138 128 117 / 0.5);
  --dw-dial-color: ${INK_MUTED};
  --dw-hover-border: rgb(188 178 165 / 0.6);
  --dw-focus-border: ${ACCENT};
  --dw-focus-outline: ${ACCENT};
  --dw-error: ${ACCENT};
  --dw-error-size: 14px;

  --dw-actions-gap: 24px;
  --dw-btn-width: 100%;
  --dw-btn-justify: flex-end;
  --dw-btn-height: 46px;
  --dw-btn-pad-x: 32px;
  --dw-btn-bg: transparent;
  --dw-btn-fg: ${INK};
  --dw-btn-border-width: 1px;
  --dw-btn-border: ${INK};
  --dw-btn-radius: 2px;
  --dw-btn-font: var(--dw-font);
  --dw-btn-size: 14px;
  --dw-btn-weight: 500;
  --dw-btn-transform: uppercase;
  --dw-btn-tracking: 0.025em;
  --dw-btn-hover-bg: ${ACCENT};
  --dw-btn-hover-fg: ${INK};
  --dw-btn-hover-border: ${ACCENT};

  --dw-fine-gap: 32px;
  --dw-fine-color: rgb(138 128 117 / 0.7);
  --dw-fine-size: 12px;
  --dw-fine-lh: 1.625;
  --dw-fine-align: left;
  --dw-fine-link: ${INK_MUTED};
  --dw-fine-link-hover: ${INK};
  --dw-fine-link-deco: underline;
  --dw-fine-link-weight: 400;
  --dw-branding-justify: flex-start;

  --dw-menu-bg: #181818;
  --dw-menu-border: rgb(138 128 117 / 0.4);
  --dw-menu-text: ${INK};
  --dw-menu-hover-bg: rgb(188 178 165 / 0.08);
  --dw-menu-radius: 2px;

  --dw-subtitle-color: ${INK_MUTED};
  --dw-success-font: var(--dw-font-display);
  --dw-success-size: 48px;
  --dw-success-lh: 1.25;
  --dw-success-color: ${INK};
  --dw-success-sub-color: ${INK_MUTED};
  --dw-success-sub-size: 16px;
  --dw-success-align: left;
  --dw-success-items: flex-start;
  --dw-success-sub-margin: 0;
  --dw-success-measure: 28rem;
}
@media (min-width: 1024px) {
  :host {
    --dw-cols: repeat(3, minmax(0, 1fr));
    --dw-gap-x: 32px;
    --dw-gap-y: 32px;
    --dw-actions-gap: 32px;
    --dw-btn-width: auto;
    --dw-success-size: 60px;
  }
}
/* the original select carried a chevron, not a clear button: keep it quiet */
[data-dw-chip] button { color: ${INK_MUTED} !important; }
`;
