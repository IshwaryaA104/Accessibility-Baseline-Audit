# Accessibility Baseline Audit — Government of Tamil Nadu Portal

## Target website
- Website: Government of Tamil Nadu State Portal
- URL: https://www.tn.gov.in/
- Related official FAQ: https://www.tn.gov.in/faq.php
- Planned test date: Record the date when you run the browser checks.
- Browser/version and viewport: Record during testing.
- Lighthouse Accessibility score: **Pending local Lighthouse run**

## Public information reviewed
The portal FAQ states that the site is GIGW compliant and provides accessibility options such as font increase/decrease and colour/contrast schemes. This is the website's own published statement; it is not an independent verification of conformance.

## Required hands-on audit
A live Lighthouse run and keyboard-only navigation pass are still required. This workspace cannot truthfully include a Lighthouse score or browser screenshots without running those tests in Chrome.

### Five audit checkpoints (not yet confirmed defects)
Record a checkpoint as an issue only if your test reproduces it.

| ID | Checkpoint | Evidence to capture | Status |
|---|---|---|---|
| A-01 | Images have meaningful alternative text where needed | Lighthouse result / inspected image element | Not tested |
| A-02 | Text and background contrast meet applicable contrast requirements | Lighthouse contrast result and screenshot | Not tested |
| A-03 | Form fields and search controls have accessible labels | Inspect label association and screenshot | Not tested |
| A-04 | All interactive elements can be reached and operated by keyboard, with visible focus | Keyboard pass notes and screenshot | Not tested |
| A-05 | Headings and landmarks provide a logical page structure | Lighthouse result / DOM inspection | Not tested |

## How to run Lighthouse
1. Open `https://www.tn.gov.in/` in Google Chrome.
2. Press `F12` and open the **Lighthouse** tab. If hidden, use the DevTools `>>` menu.
3. Select **Accessibility** (you may also select Performance if desired).
4. Choose Desktop or Mobile and click **Analyze page load**.
5. Save a screenshot showing the Accessibility score and audit results as `docs/evidence/lighthouse-accessibility.png`.

## Keyboard-only test
1. Reload the page.
2. Do not use the mouse. Press `Tab` repeatedly and note the focus order.
3. Use `Shift+Tab` to move backwards.
4. Use `Enter` to activate links and `Space` for buttons/checkboxes where appropriate.
5. Check whether focus is visible and whether menus or controls can be operated.
6. Save notes and a screenshot as `docs/evidence/keyboard-navigation.png`.

## Findings and priorities
Do not fill in a defect based on assumption. For each confirmed finding, record:
- exact page/component and steps to reproduce;
- screenshot or Lighthouse audit name;
- user impact;
- priority (High/Medium/Low);
- recommended fix and owner.

## Evidence checklist
- [ ] Lighthouse screenshot added.
- [ ] Keyboard navigation evidence added.
- [ ] Five real findings documented (or clearly explain any checkpoint that passed).
- [ ] CSV worksheet updated with evidence and remediation.
- [ ] README and architecture notes reviewed.
