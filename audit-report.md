# Accessibility Baseline Audit Report

## Audit metadata
- Website name: **To be filled after selecting the target website**
- Website URL: **To be filled**
- Date and time tested: **To be filled**
- Browser and version: **To be filled**
- Viewport/device: **To be filled**
- Lighthouse version: **To be filled**
- Lighthouse Accessibility score: **To be filled from the actual report**

## Method
1. Run Lighthouse in Chrome with the Accessibility category enabled.
2. Review failed audits and inspect the affected page elements.
3. Navigate the page using only the keyboard (Tab, Shift+Tab, Enter, Space, and arrow keys where applicable).
4. Record reproducible observations and attach screenshots.

## Findings
The following are **audit checks to investigate, not confirmed defects**. Keep a row only if you verify it on the selected website. Replace this section with five evidence-backed findings before submission.

| ID | Check to investigate | Evidence required | Suggested priority |
|---|---|---|---|
| A-01 | Images missing meaningful alternative text | Lighthouse audit name and screenshot/element | High if informative content is inaccessible |
| A-02 | Text/background contrast below WCAG threshold | Lighthouse contrast result and affected colors | High |
| A-03 | Form controls missing accessible labels | Element inspection and screenshot | High |
| A-04 | Keyboard focus is not visible or a control cannot be reached | Keyboard test steps and screenshot/video | High |
| A-05 | Heading levels or landmarks do not provide a clear structure | DOM inspection and screenshot | Medium |

## Remediation priority guide
- **High:** blocks access to key content or a core task for keyboard or assistive-technology users.
- **Medium:** creates significant navigation or comprehension difficulty but has a workaround.
- **Low:** improves consistency or polish without blocking the main task.

## Evidence log
Add genuine files under `docs/evidence/` and reference them here:
- `lighthouse-accessibility.png` — pending
- `keyboard-navigation.png` — pending
- Additional issue screenshots — pending

## Limitations
This report is a template until the target site is tested. Do not describe the checks above as observed issues until they are verified.
