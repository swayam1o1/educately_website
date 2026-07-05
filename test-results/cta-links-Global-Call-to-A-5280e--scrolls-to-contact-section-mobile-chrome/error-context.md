# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta-links.spec.ts >> Global Call-to-Action Links >> TC-01: "Talk to the Founder" Nav button scrolls to contact section
- Location: e2e/cta-links.spec.ts:16:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('.nav-btn')
    - locator resolved to <a href="#contact" class="btn btn-outline nav-btn">Talk to the Founder</a>
  - attempting click action
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and stable
      - element is not visible
    - retrying click action
      - waiting 100ms
    44 × waiting for element to be visible, enabled and stable
       - element is not visible
     - retrying click action
       - waiting 500ms

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - banner [ref=e2]:
    - generic [ref=e3]:
      - generic [ref=e4]:
        - img [ref=e6]
        - generic [ref=e9]: EducatelyAI
        - generic [ref=e10]: Pre-Seed Open
      - navigation [ref=e12]:
        - link "The Problem" [ref=e13] [cursor=pointer]:
          - /url: "#problem"
        - link "The Product" [ref=e14] [cursor=pointer]:
          - /url: "#product"
        - link "See It In Action" [ref=e15] [cursor=pointer]:
          - /url: "#simulator"
        - link "Traction" [ref=e16] [cursor=pointer]:
          - /url: "#traction"
        - link "The Founder" [ref=e17] [cursor=pointer]:
          - /url: "#founder"
        - link "Market" [ref=e18] [cursor=pointer]:
          - /url: "#market"
        - link "Pre-Seed Ask" [ref=e19] [cursor=pointer]:
          - /url: "#ask"
      - button "Toggle menu" [active] [ref=e20] [cursor=pointer]:
        - img [ref=e21]
  - main [ref=e24]:
    - generic [ref=e26]:
      - generic [ref=e27]:
        - generic [ref=e28]:
          - img [ref=e29]
          - text: Every Student. Every School. Every Curriculum.
        - heading "Every Student Deserves a Tutor Who Knows Their School." [level=1] [ref=e32]
        - generic [ref=e33]:
          - paragraph [ref=e34]: Two students. Ten miles apart. Different curricula. One AI that knows the difference.
          - paragraph: Khan Academy teaches the world. We teach what your school assigned for Tuesday.
        - generic [ref=e35]:
          - link "See How It Works" [ref=e36] [cursor=pointer]:
            - /url: "#simulator"
            - img [ref=e37]
            - text: See How It Works
          - link "Talk to the Founder" [ref=e40] [cursor=pointer]:
            - /url: "#contact"
            - img [ref=e41]
            - text: Talk to the Founder
      - generic [ref=e43]:
        - generic [ref=e48]: MISSION STATEMENT
        - generic [ref=e49]:
          - img [ref=e50]
          - blockquote [ref=e53]: "\"A first-generation student in Southeast DC has the same ambition as a kid in Bethesda — but not the same shot. We built the tutor that closes that gap.\""
          - generic [ref=e54]:
            - generic [ref=e55]:
              - generic [ref=e56]: Jayaram Srinivasan
              - text: Founder & CEO, Educately AI
            - generic [ref=e57]: DCPSMCPS
    - generic [ref=e59]:
      - generic [ref=e60]:
        - heading "01." [level=2] [ref=e61]:
          - generic [ref=e62]: "01."
        - paragraph [ref=e63]: Why traditional AI tutors fail the classroom reality.
      - generic [ref=e64]:
        - generic [ref=e65]:
          - img [ref=e67]
          - generic [ref=e70]: $0B
          - generic [ref=e71]: Tutoring market size with zero curriculum precision
        - generic [ref=e72]:
          - img [ref=e74]
          - generic [ref=e76]: "0"
          - generic [ref=e77]: Competitor platforms mapped to local district curricula
        - generic [ref=e78]:
          - img [ref=e80]
          - generic [ref=e85]: 0M+
          - generic [ref=e86]: US students struggling without a curriculum-aware tutor
      - generic [ref=e87]:
        - generic [ref=e88]:
          - heading [level=3] [ref=e89]
          - paragraph [ref=e90]:
            - text: A student in
            - strong [ref=e91]: Fairfax County (FCPS)
            - text: and one in
            - strong [ref=e92]: Falls Church (FCCPS)
            - text: are ten miles apart — but studying entirely different curricula. Every tutoring app treats them identically.
          - paragraph [ref=e93]: Students who care deeply fall behind not from a lack of effort, but from a lack of tools built specifically for their school's pacing guides and state standards.
          - generic [ref=e94]:
            - paragraph [ref=e95]:
              - text: Private tutors who know the district cost
              - strong [ref=e96]: $80–$150 an hour
              - text: .
            - paragraph [ref=e98]:
              - text: That is not a gap.
              - strong [ref=e99]: That is a wall.
        - generic [ref=e101]:
          - generic [ref=e102]:
            - generic [ref=e103]: Fairfax County (FCPS)
            - generic [ref=e104]:
              - generic [ref=e105]:
                - img [ref=e106]
                - text: SOL Standard 7.4
              - generic [ref=e108]:
                - img [ref=e109]
                - text: Week 12 Pacing
          - generic [ref=e111]: THE CURRICULUM WALL
          - generic [ref=e112]:
            - generic [ref=e113]: Falls Church (FCCPS)
            - generic [ref=e114]:
              - generic [ref=e115]:
                - img [ref=e116]
                - text: Common Core 7.RP.A
              - generic [ref=e118]:
                - img [ref=e119]
                - text: Week 10 Pacing
    - generic [ref=e122]:
      - generic [ref=e123]:
        - heading "02." [level=2] [ref=e124]:
          - generic [ref=e125]: "02."
        - paragraph [ref=e126]: Educately AI is not a chatbot. It is a curriculum-aware learning engine.
      - generic [ref=e127]:
        - generic [ref=e128]:
          - generic [ref=e129]:
            - img [ref=e131]
            - generic [ref=e134]: CORE TECH
          - heading "District Curriculum Mapping" [level=3] [ref=e135]
          - paragraph [ref=e136]: Every session is tied to the exact pacing guide of the student's district — FCPS, MCPS, DCPS, and expanding.
          - generic [ref=e137]:
            - generic [ref=e138]: FCPS
            - generic [ref=e139]: MCPS
            - generic [ref=e140]: DCPS
            - generic [ref=e141]: + Expanding
        - generic [ref=e142]:
          - generic [ref=e143]:
            - img [ref=e145]
            - generic [ref=e148]: METHODOLOGY
          - heading "Socratic AI Engine" [level=3] [ref=e149]
          - paragraph [ref=e150]: The AI never gives the answer. It asks the guiding question that makes the student find it for themselves.
          - generic [ref=e151]:
            - generic [ref=e152]: What if we cut it in half?
            - generic [ref=e153]: Ah, that makes 2 parts!
        - generic [ref=e154]:
          - generic [ref=e155]:
            - img [ref=e157]
            - generic [ref=e165]: MEMORY
          - heading "Persistent AI Memory" [level=3] [ref=e166]
          - paragraph [ref=e167]: Every session builds on the last. The AI remembers exactly what the student struggled with and adapts future lessons.
          - generic [ref=e168]:
            - generic [ref=e169]: Fractions
            - generic [ref=e171]: Decimals
            - generic [ref=e173]: Ratios
        - generic [ref=e174]:
          - generic [ref=e175]:
            - img [ref=e177]
            - generic [ref=e180]: ENGAGEMENT
          - heading "Gamified Progress" [level=3] [ref=e181]
          - paragraph [ref=e182]: Curriculum XP, streak tracking, mastery badges — the same psychological mechanics as Duolingo, built for academics.
          - generic [ref=e183]:
            - generic [ref=e184]:
              - img [ref=e185]
              - text: 5 Day Streak
            - generic [ref=e189]: 1,240 / 1,500 XP
        - generic [ref=e190]:
          - generic [ref=e191]:
            - img [ref=e193]
            - generic [ref=e198]: SOCIAL
          - heading "Classroom Leaderboards" [level=3] [ref=e199]
          - paragraph [ref=e200]: Students compete within their grade and district only. 100% COPPA-compliant, using anonymous, fun academic aliases.
          - generic [ref=e201]:
            - generic [ref=e202]:
              - generic [ref=e203]: 🥇 CalculusCoyote
              - generic [ref=e204]: 4,890 XP
            - generic [ref=e205]:
              - generic [ref=e206]: 🥈 QuantumQuokka (You)
              - generic [ref=e207]: 4,210 XP
        - generic [ref=e208]:
          - generic [ref=e209]:
            - img [ref=e211]
            - generic [ref=e214]: TRANSPARENCY
          - heading "Parent & Teacher Visibility" [level=3] [ref=e215]
          - paragraph [ref=e216]: Weekly progress reports export automatically. Every XP point and conceptual milestone is transparent to parents and teachers.
          - generic [ref=e217] [cursor=pointer]:
            - img [ref=e218]
            - text: View Weekly Report PDF
    - generic [ref=e222]:
      - generic [ref=e223]:
        - heading "03." [level=2] [ref=e224]:
          - generic [ref=e225]: "03."
        - paragraph [ref=e226]: Experience how the Socratic AI guides students through their local standards.
      - generic [ref=e227]:
        - generic [ref=e228]:
          - generic [ref=e229]: Select Demo Standard
          - button "Math Grade 7 · Rational Numbers FCPS SOL 7.4" [ref=e230] [cursor=pointer]:
            - generic [ref=e231]: Math
            - generic [ref=e232]:
              - heading "Grade 7 · Rational Numbers" [level=4] [ref=e233]
              - paragraph [ref=e234]: FCPS SOL 7.4
          - button "ELA Grade 8 · Argumentative MCPS W.8.1" [ref=e235] [cursor=pointer]:
            - generic [ref=e236]: ELA
            - generic [ref=e237]:
              - heading "Grade 8 · Argumentative" [level=4] [ref=e238]
              - paragraph [ref=e239]: MCPS W.8.1
          - button "Science Grade 6 · Ecosystems DCPS 6-LS2-4" [ref=e240] [cursor=pointer]:
            - generic [ref=e241]: Science
            - generic [ref=e242]:
              - heading "Grade 6 · Ecosystems" [level=4] [ref=e243]
              - paragraph [ref=e244]: DCPS 6-LS2-4
        - generic [ref=e245]:
          - generic [ref=e246]:
            - generic [ref=e251]:
              - generic [ref=e252]: Educately AI Tutor
              - generic [ref=e253]: Math · Grade 7 · FCPS SOL 7.4
            - generic [ref=e254]: FCPS SOL 7.4
          - generic [ref=e255]:
            - generic [ref=e256]:
              - generic [ref=e257]: Student
              - generic [ref=e258]: I don't get fractions at all. What even is 3/4?
            - generic [ref=e259]:
              - generic [ref=e260]: Educately AI
              - generic [ref=e261]:
                - text: Imagine a pizza cut into 4 equal slices. If you eat 3, you've had 3 out of 4 equal parts — that's 3/4.
                - text: "Now: if you cut the same pizza into 8 slices and want the same amount, how many slices would you take?"
          - generic [ref=e262]:
            - generic [ref=e263]:
              - button "Is it 6 slices?" [ref=e264] [cursor=pointer]
              - button "I'm still a bit confused." [ref=e265] [cursor=pointer]
            - generic [ref=e266]:
              - textbox "Type your own question or solution..." [ref=e267]
              - button [disabled] [ref=e268]:
                - img [ref=e269]
    - generic [ref=e273]:
      - generic [ref=e274]:
        - heading "04." [level=2] [ref=e275]:
          - generic [ref=e276]: "04."
        - paragraph [ref=e277]: Educately AI is not a pitch deck. It is a product being built right now.
      - generic [ref=e278]:
        - generic [ref=e279]:
          - generic [ref=e280]: "01"
          - generic [ref=e281]:
            - heading "Engine in Active Development" [level=3] [ref=e282]
            - paragraph [ref=e283]: Our core AI tutoring engine is running curriculum-aware sessions inside active internal testing frameworks.
        - generic [ref=e284]:
          - generic [ref=e285]: "02"
          - generic [ref=e286]:
            - heading "Curriculum Data Live" [level=3] [ref=e287]
            - paragraph [ref=e288]: Pacing guides and educational standards ingested and searchable by standard across FCPS, MCPS, and DCPS.
        - generic [ref=e289]:
          - generic [ref=e290]: "03"
          - generic [ref=e291]:
            - heading "Pilot Mentoring Active" [level=3] [ref=e292]
            - paragraph [ref=e293]: We are running active pilot mentoring programs serving low-income K-12 students across the DMV region.
        - generic [ref=e294]:
          - generic [ref=e295]: "04"
          - generic [ref=e296]:
            - heading "YC F2026 & Pre-Seed" [level=3] [ref=e297]
            - paragraph [ref=e298]: YC Fellowship 2026 application submitted. Pre-seed funding round is currently open for early alignment.
    - generic [ref=e300]:
      - generic [ref=e301]:
        - generic [ref=e302]:
          - img [ref=e304]
          - generic [ref=e307]:
            - img [ref=e308]
            - text: GWU
        - generic [ref=e311]:
          - generic [ref=e312]: Gilman Scholar
          - generic [ref=e313]: Leidos BI Analyst
          - generic [ref=e314]: DMV K-12 Mentor
      - generic [ref=e315]:
        - generic [ref=e316]:
          - heading "05." [level=2] [ref=e317]:
            - generic [ref=e318]: "05."
          - heading "Jayaram Srinivasan" [level=3] [ref=e319]
          - paragraph [ref=e320]: GWU Information Systems · Gilman Scholar · Leidos BI Analyst
        - paragraph [ref=e321]: "He has spent years mentoring underserved K-12 students across the DMV region and built Educately AI to solve the problem he witnessed firsthand: students falling behind not from a lack of effort, but from a lack of tools built specifically for their school."
        - generic [ref=e322]:
          - generic [ref=e323]: THE EDUCATELY AI ETHOS
          - paragraph [ref=e324]: "\"Show up because you care. Say the hard truth. Build something real.\""
    - generic [ref=e326]:
      - generic [ref=e327]:
        - heading "06." [level=2] [ref=e328]:
          - generic [ref=e329]: "06."
        - paragraph [ref=e330]: Solving a $123 Billion problem with localized curriculum precision.
      - generic [ref=e331]:
        - generic [ref=e332]:
          - heading "$123B" [level=4] [ref=e333]
          - paragraph [ref=e334]: Total Addressable Market (TAM) — Global tutoring
        - generic [ref=e335]:
          - heading "$38B" [level=4] [ref=e336]
          - paragraph [ref=e337]: Serviceable Addressable Market (SAM) — US K-12
        - generic [ref=e338]:
          - heading "7%" [level=4] [ref=e339]
          - paragraph [ref=e340]: Annual Market Growth Rate (CAGR)
      - generic [ref=e341]:
        - paragraph [ref=e342]: The tutoring market has never been mapped to local district curriculum at scale.
        - paragraph [ref=e343]:
          - text: "No platform checks all four boxes:"
          - strong [ref=e344]: District Precision
          - text: ","
          - strong [ref=e345]: Persistent AI Memory
          - text: ","
          - strong [ref=e346]: True Personalization
          - text: ", and a"
          - strong [ref=e347]: Freemium Model
          - text: . Educately AI checks all four.
      - table [ref=e349]:
        - rowgroup [ref=e350]:
          - row "Platform District Curriculum AI Memory Personalization Freemium" [ref=e351]:
            - columnheader "Platform" [ref=e352]
            - columnheader "District Curriculum" [ref=e353]
            - columnheader "AI Memory" [ref=e354]
            - columnheader "Personalization" [ref=e355]
            - columnheader "Freemium" [ref=e356]
        - rowgroup [ref=e357]:
          - row "Educately AI Yes Yes Yes Yes" [ref=e358]:
            - cell "Educately AI" [ref=e359]:
              - img [ref=e361]
              - text: Educately AI
            - cell "Yes" [ref=e364]:
              - generic [ref=e365]:
                - img [ref=e366]
                - text: "Yes"
            - cell "Yes" [ref=e369]:
              - generic [ref=e370]:
                - img [ref=e371]
                - text: "Yes"
            - cell "Yes" [ref=e374]:
              - generic [ref=e375]:
                - img [ref=e376]
                - text: "Yes"
            - cell "Yes" [ref=e379]:
              - generic [ref=e380]:
                - img [ref=e381]
                - text: "Yes"
          - row "Khan Academy Partial No Partial Yes" [ref=e384]:
            - cell "Khan Academy" [ref=e385]
            - cell "Partial" [ref=e386]:
              - generic [ref=e387]:
                - img [ref=e388]
                - text: Partial
            - cell "No" [ref=e391]:
              - generic [ref=e392]:
                - img [ref=e393]
                - text: "No"
            - cell "Partial" [ref=e397]:
              - generic [ref=e398]:
                - img [ref=e399]
                - text: Partial
            - cell "Yes" [ref=e402]:
              - generic [ref=e403]:
                - img [ref=e404]
                - text: "Yes"
          - row "Chegg No No No No" [ref=e407]:
            - cell "Chegg" [ref=e408]
            - cell "No" [ref=e409]:
              - generic [ref=e410]:
                - img [ref=e411]
                - text: "No"
            - cell "No" [ref=e415]:
              - generic [ref=e416]:
                - img [ref=e417]
                - text: "No"
            - cell "No" [ref=e421]:
              - generic [ref=e422]:
                - img [ref=e423]
                - text: "No"
            - cell "No" [ref=e427]:
              - generic [ref=e428]:
                - img [ref=e429]
                - text: "No"
          - row "Google Classroom Partial No No Yes" [ref=e433]:
            - cell "Google Classroom" [ref=e434]
            - cell "Partial" [ref=e435]:
              - generic [ref=e436]:
                - img [ref=e437]
                - text: Partial
            - cell "No" [ref=e440]:
              - generic [ref=e441]:
                - img [ref=e442]
                - text: "No"
            - cell "No" [ref=e446]:
              - generic [ref=e447]:
                - img [ref=e448]
                - text: "No"
            - cell "Yes" [ref=e452]:
              - generic [ref=e453]:
                - img [ref=e454]
                - text: "Yes"
    - generic [ref=e458]:
      - generic [ref=e459]:
        - heading "07." [level=2] [ref=e460]:
          - generic [ref=e461]: "07."
        - heading [level=3] [ref=e462]
        - paragraph [ref=e463]: Piloting 3 school districts. Proving retention. Positioning for Seed.
      - generic [ref=e464]:
        - generic [ref=e465]:
          - heading "Fund Allocation" [level=3] [ref=e466]
          - paragraph [ref=e467]: Hover or tap on segments to inspect our deployment plan.
          - generic [ref=e468]:
            - generic [ref=e469]:
              - img [ref=e470]
              - generic:
                - generic: $25K
                - generic: Pre-Seed
            - generic [ref=e478]:
              - heading "Engineering (40%)" [level=4] [ref=e480]
              - paragraph [ref=e481]: $10,000
              - paragraph [ref=e482]: Ingestion of detailed pacing guides/standards across DMV districts. Core NLP model tuning for high-precision Socratic prompting.
          - generic [ref=e483]:
            - generic [ref=e486] [cursor=pointer]: Engineering (40%)
            - generic [ref=e489] [cursor=pointer]: Product Development
            - generic [ref=e492] [cursor=pointer]: Go-to-Market (20%)
            - generic [ref=e495] [cursor=pointer]: Operations &
        - generic [ref=e496]:
          - generic [ref=e501]: 12-MONTH PLAN
          - generic [ref=e502]:
            - heading "Milestones & Roadmap" [level=3] [ref=e503]
            - list [ref=e504]:
              - listitem [ref=e505]:
                - img [ref=e507]
                - generic [ref=e510]:
                  - strong [ref=e511]: Launch Pilots in 3 Districts
                  - paragraph [ref=e512]: Expand live testing into three major target school districts within the region.
              - listitem [ref=e513]:
                - img [ref=e515]
                - generic [ref=e518]:
                  - strong [ref=e519]: Prove Student Retention
                  - paragraph [ref=e520]: Validate pacing-guide-aware tutoring against classroom outcomes to prove organic retention.
              - listitem [ref=e521]:
                - img [ref=e523]
                - generic [ref=e528]:
                  - strong [ref=e529]: Position for Seed Round
                  - paragraph [ref=e530]: Build institutional metrics to raise full institutional seed capital.
            - generic [ref=e531]:
              - img [ref=e532]
              - blockquote [ref=e534]: "\"We respond to every message within 5 business days. We do not ghost. Every contact gets a reply.\""
              - text: — Educately AI Pledge
    - generic [ref=e536]:
      - heading "Every Student. Every School. Every Curriculum." [level=2] [ref=e537]
      - heading [level=2] [ref=e538]
      - paragraph [ref=e539]: Let's talk about closing the academic gap together.
      - generic [ref=e540]:
        - link "Schedule a Call calendly.com/jayaram-educately/intro-call Book Meeting" [ref=e541] [cursor=pointer]:
          - /url: https://calendly.com/jayaram-educately/intro-call
          - img [ref=e543]
          - heading "Schedule a Call" [level=3] [ref=e545]
          - paragraph [ref=e546]: calendly.com/jayaram-educately/intro-call
          - generic [ref=e547]:
            - text: Book Meeting
            - img [ref=e548]
        - link "Send an Email jayaram@educately.ai Write Message" [ref=e550] [cursor=pointer]:
          - /url: mailto:jayaram@educately.ai
          - img [ref=e552]
          - heading "Send an Email" [level=3] [ref=e555]
          - paragraph [ref=e556]: jayaram@educately.ai
          - generic [ref=e557]:
            - text: Write Message
            - img [ref=e558]
        - link "Official Domain educately.ai Visit Site" [ref=e560] [cursor=pointer]:
          - /url: http://educately.ai
          - img [ref=e562]
          - heading "Official Domain" [level=3] [ref=e565]
          - paragraph [ref=e566]: educately.ai
          - generic [ref=e567]:
            - text: Visit Site
            - img [ref=e568]
  - contentinfo [ref=e570]:
    - generic [ref=e571]:
      - generic [ref=e572]:
        - generic [ref=e573]: EducatelyAI
        - paragraph [ref=e574]: © 2026 Educately AI. All rights reserved.
      - generic [ref=e575]:
        - link "Back to Top" [ref=e576] [cursor=pointer]:
          - /url: "#hero"
        - link "The Problem" [ref=e577] [cursor=pointer]:
          - /url: "#problem"
        - link "The Product" [ref=e578] [cursor=pointer]:
          - /url: "#product"
        - link "Simulator" [ref=e579] [cursor=pointer]:
          - /url: "#simulator"
  - button "Open Next.js Dev Tools" [ref=e585] [cursor=pointer]:
    - img [ref=e586]
  - alert [ref=e589]
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.describe('Global Call-to-Action Links', () => {
  4  |   
  5  |   test.beforeEach(async ({ page }) => {
  6  |     // Go to the homepage before every test
  7  |     await page.goto('/');
  8  |     
  9  |     // If the mobile hamburger menu button is visible (on iPhone/Android), click it to expose nav links
  10 |     const mobileMenuBtn = page.locator('.mobile-toggle');
  11 |     if (await mobileMenuBtn.isVisible()) {
  12 |       await mobileMenuBtn.click();
  13 |     }
  14 |   });
  15 | 
  16 |   test('TC-01: "Talk to the Founder" Nav button scrolls to contact section', async ({ page }) => {
  17 |     // Click the button in the header nav
> 18 |     await page.locator('.nav-btn').click();
     |                                    ^ Error: locator.click: Test timeout of 30000ms exceeded.
  19 |     
  20 |     // Assert the URL appended the #contact anchor
  21 |     await expect(page).toHaveURL(/.*#contact/);
  22 |   });
  23 | 
  24 |   test('TC-02: "Talk to the Founder" Hero button scrolls to contact section', async ({ page }) => {
  25 |     // Click the secondary button in the hero section
  26 |     await page.locator('.hero-actions .btn-secondary').click();
  27 |     
  28 |     // Assert the URL appended the #contact anchor
  29 |     await expect(page).toHaveURL(/.*#contact/);
  30 |   });
  31 | 
  32 |   test('TC-03: "Schedule a Call" card opens Calendly in a new tab without 404', async ({ page, context }) => {
  33 |     // Set up a listener for the new tab BEFORE clicking
  34 |     const pagePromise = context.waitForEvent('page');
  35 |     
  36 |     // Click the main contact card
  37 |     await page.getByRole('link', { name: /Schedule a Call/i }).click();
  38 |     
  39 |     // Catch the new tab
  40 |     const newPage = await pagePromise;
  41 |     await newPage.waitForLoadState();
  42 | 
  43 |     // Assert that the Calendly URL is correct
  44 |     await expect(newPage).toHaveURL(/.*calendly.com\/jayaram-educately\/intro-call/);
  45 | 
  46 |     // Assert that Calendly's 404 text is NOT on the screen
  47 |     await expect(newPage.getByRole('heading', { name: 'Page not found' })).not.toBeVisible();
  48 |   });
  49 | });
  50 | 
```