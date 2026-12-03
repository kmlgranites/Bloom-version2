# Bloom · Version 2 — React prototype

The full working Bloom prototype (sign-up, onboarding, paywall, dashboard, Auto Apply / Manual apply, Apply settings, profile, settings), plus:
- Plan & billing with Dodo Payments: checkout (card, UPI, Google Pay), bank check, declined and success states, update card, change plan, cancel, payment failed (on hold) and reactivate
- Phone Settings list (tap a section, "‹ Settings" to go back)
- Phone-width fixes, Manual apply opens the All tab, "Payment failed" in Scenarios

## Run
Static files only. Open `index.html` through a local server (`npx serve .` or `python3 -m http.server`).
React, ReactDOM and Babel load from unpkg.com, so it needs an internet connection.

## Deploy
Push this folder to GitHub. Vercel (or GitHub Pages) serves `index.html` with no build step.
