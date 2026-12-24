# BehaviorGuard

**Live demo:** [https://fahadjavaid114.github.io/BehaviorGuard/](https://fahadjavaid114.github.io/BehaviorGuard/)

A React prototype originally developed for the Information Security course by **Fahad Javaid and [Muhammad Sohaib](https://github.com/muhammadsohaib902)**. The original experiment explored weighted similarities between behavioral profiles; this portfolio edition demonstrates the comparison with deliberately invented aggregate values in a local browser.

## Demonstration

- Compare a fixed synthetic baseline against similar, moderate-variance, and high-deviation sample profiles.
- Inspect average dwell time, flight time and pointer velocity with their individual deviations.
- View an illustrative score and an example threshold.
- Review up to twelve simulated sessions in a chart and textual list, then clear them.

## Privacy and scope

This is a **synthetic-only educational simulator**, not an authentication system, threat detector or validated behavioral biometrics model. It does not enroll people, collect keystrokes or pointer movements, ask for credentials, persist session records, transmit data, create accounts, send email, or perform two-factor authentication. No actual user data is included. The original private login, password recovery, and interaction-tracking components were excluded from the public-safe edition before import. Original scoring and styling are retained, with validation and a synthetic dashboard added for demonstration.

The score is a weighted sum of capped relative deviations, with 35% each for dwell and flight time and 30% for average pointer velocity. Threshold 60 is illustrative and not calibrated. The example does not claim any association between a low score and credential theft, impersonation, or real-world identity errors.

## Local run setup

Clone the repository (or download its ZIP and open the extracted folder):

```sh
git clone https://github.com/fahadjavaid114/BehaviorGuard.git
cd BehaviorGuard
```

Use Node.js 22.12+ (or 20.19+ for supported dependencies).

```sh
npm ci
npm run dev
```

Open the local Vite URL printed by the terminal. Choose a sample, compare profiles, and inspect the metrics and history. No external service or keys are needed.

```sh
npm test
npm run lint
npm run build
```

Tests cover scoring bounds, threshold rounding, zero values, invalid inputs, fixture coverage, source checks for disallowed collection and storage, and server-rendering the actual React entry. The interactive browser flow has not been manually tested. The build writes to the ignored `dist/` directory.

## Stack

React, Vite, Tailwind CSS, Recharts, JavaScript and Node's built-in test runner.

## GitHub Pages deployment

The published static assets are on the separate `gh-pages` branch. To rebuild after source updates, use the locked dependencies and repository-specific base: `npm ci` then `npm run build -- --base=/BehaviorGuard/`. Publish only the generated `dist/` files and `.nojekyll` to that branch.
