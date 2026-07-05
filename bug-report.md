# Educately AI - Sprint Zero QA Bug Reports

### 🐞 Issue 1: Hardcoded Calendly links return 404 Page Not Found
* **Severity:** CRITICAL (Blocker)
* **Description:** The global Call-to-Action buttons for booking a meeting are currently hardcoded to the placeholder URL from the PRD, which results in a dead link.
* **Steps to Reproduce:**
  1. Navigate to the Home page.
  2. Click the "Schedule a Call" card in the Contact section.
  3. Observe the new tab that opens.
* **Expected Result:** The button should redirect to a live, functional Calendly booking page.
* **Actual Result:** The browser attempts to load `calendly.com/jayaram-educately/intro-call`, which returns a Calendly `404 Page Not Found` error.
* **Action Required:** Full-Stack developer needs to request the live scheduling link from the founder and update the `<CalendlyButton/>` component.

---

### 🐞 Issue 2: Missing Contact Form UI (Using mailto: instead of API route)
* **Severity:** CRITICAL (Feature Missing)
* **Description:** The PRD explicitly requires a built-in form (Name, Email, Message) that submits to a `/api/contact` backend route. The current frontend implementation completely missed this and used a standard `mailto:` link instead.
* **Steps to Reproduce:**
  1. Scroll down to the Contact section on the Home page.
  2. Locate the "Send an Email" card.
  3. Inspect the element or click it.
* **Expected Result:** There should be a UI form with input fields for Name, Email, and Message, and a submit button that triggers an API call.
* **Actual Result:** It is currently implemented as a static anchor tag: `<a href="mailto:jayaram@educately.ai">`. This blocks QA from testing form validation and blocks the Backend developer from connecting their Gmail OAuth2 logic.
* **Action Required:** Full-Stack developer must build the Next.js form components, remove the `mailto:` link, and wire the submit button to the API route.

---

### 🐞 Issue 3: "Talk to the Founder" CTA is missing from mobile navigation
* **Severity:** HIGH
* **Description:** During cross-device testing (Pixel 7 / iPhone 14), the main "Talk to the Founder" navigation button disappears. While hiding it from the top header on small screens is expected, it was not added to the expanded hamburger menu as a fallback.
* **Steps to Reproduce:**
  1. Load the site on a mobile viewport (under 768px width).
  2. Click the hamburger menu icon to open the mobile navigation.
  3. Look for the Contact / Talk to the Founder CTA.
* **Expected Result:** Mobile users should have a clear Call-to-Action inside the expanded navigation menu to reach out to the founder.
* **Actual Result:** The CTA is completely absent on mobile devices, preventing mobile users from easily navigating to the contact section from the top of the page.
* **Action Required:** Add the `.nav-btn` CTA inside the mobile menu dropdown component.
