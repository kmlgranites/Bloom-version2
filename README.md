# Bloom · Version 2 — clickable prototype

Static HTML prototype of Bloom (sign-up, onboarding, paywall, dashboard, Apply settings, profile, settings and the Dodo Payments billing flow).
Every screen is its own page. Links, tabs, toggles and the **Scenarios** menu work. No build step and no dependencies.

## Run it
- Open `index.html` in a browser, or
- Serve the folder: `npx serve .` (or `python3 -m http.server`)

## Publish on GitHub Pages
1. Push this folder to a repository.
2. Settings → Pages → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. Open `https://<your-user>.github.io/<repo>/`.

Fonts: Proxima Soft (in `assets/fonts`, check your licence before making the repo public) and Inter/Nunito from Google Fonts.
Card fields on the billing screens are placeholders for the Dodo Payments inline checkout frame.

## Screens
| Section | Screen |
|---|---|
| Dashboard | [Dashboard · Welcome](index.html) |
| Dashboard | [Auto Apply · Searching](Dashboard.html) |
| Dashboard | [Auto Apply · Mode menu](Dashboard-Mode-menu.html) |
| Dashboard | [Apply credits](Dashboard-Credits-popover.html) |
| Dashboard | [Account menu](Dashboard-Account-menu.html) |
| Dashboard | [Apply credits](Credits.html) |
| Dashboard | [Plans](Plans.html) |
| Dashboard | [Last free application](Dashboard-Last-one-left.html) |
| Dashboard | [Free applications used](Dashboard-Limit-reached.html) |
| Dashboard | [Auto Apply · Running](Dashboard-Auto.html) |
| Dashboard | [Job panel · Overview](Dashboard-Job-Overview.html) |
| Dashboard | [Job panel · Application](Dashboard-Job-Application.html) |
| Dashboard | [Job panel · Job Fit](Dashboard-Job-Fit.html) |
| Dashboard | [Manual apply · Needs you](Dashboard-Manual-Needs-you.html) |
| Dashboard | [Manual apply · To review](Dashboard-Manual-To-review.html) |
| Dashboard | [Manual apply · Applied](Dashboard-Manual-Applied.html) |
| Dashboard | [Manual apply · All](Dashboard-Manual-All.html) |
| Dashboard | [Match detail](Dashboard-Match-detail.html) |
| Sign in & onboarding | [Sign up](Sign-up.html) |
| Sign in & onboarding | [Log in](Sign-in.html) |
| Sign in & onboarding | [Onboarding · Upload your resume](Onboarding-1-Upload.html) |
| Sign in & onboarding | [Onboarding · Where do you live](Onboarding-2-Address.html) |
| Sign in & onboarding | [Onboarding · Tell me about you](Onboarding-3-You.html) |
| Sign in & onboarding | [Onboarding · How should we reach out](Onboarding-4-Contact.html) |
| Sign in & onboarding | [Onboarding · Where can you work](Onboarding-5-Eligibility.html) |
| Sign in & onboarding | [Onboarding · A few last questions](Onboarding-6-Checklist.html) |
| Sign in & onboarding | [Onboarding · How should we apply for you](Onboarding-7-Apply-mode.html) |
| Sign in & onboarding | [Setting up Bloom](Onboarding-Activating.html) |
| Sign in & onboarding | [Your first matches](Paywall-1-Matches.html) |
| Sign in & onboarding | [Choose a plan](Paywall-2-Plans.html) |
| Sign in & onboarding | [Checkout](Paywall-3-Checkout.html) |
| Apply settings & profile | [Apply settings](Apply-settings.html) |
| Apply settings & profile | [Profile](Profile.html) |
| Apply settings & profile | [Profile · Finish your profile](Profile-Nudge.html) |
| Apply settings & profile | [Profile · Edit personal information](Profile-Edit-Personal.html) |
| Apply settings & profile | [Profile · Edit summary](Profile-Edit-Summary.html) |
| Apply settings & profile | [Profile · Edit education](Profile-Edit-Education.html) |
| Apply settings & profile | [Profile · Edit experience](Profile-Edit-Experience.html) |
| Apply settings & profile | [Profile · Edit projects](Profile-Edit-Projects.html) |
| Apply settings & profile | [Profile · Edit certifications](Profile-Edit-Certifications.html) |
| Apply settings & profile | [Profile · Edit work authorization](Profile-Edit-Defaults.html) |
| Apply settings & profile | [Profile · Edit skills](Profile-Edit-Skills.html) |
| Apply settings & profile | [Profile · Edit equal employment info](Profile-Edit-EEO.html) |
| Settings & help | [Settings · Account](Settings-Account.html) |
| Settings & help | [Settings · Plan & billing](Settings-Billing.html) |
| Settings & help | [Settings · Referrals](Settings-Referrals.html) |
| Settings & help | [Settings · About & help](Settings-About.html) |
| Settings & help | [Feature request](Settings-Feature-request.html) |
| Settings & help | [Help center](Help-center.html) |
| Settings & help | [Terms of service](Terms.html) |
| Settings & help | [Privacy policy](Privacy.html) |
| Settings & help | [Billing · Checkout (Dodo inline)](Billing-Checkout.html) |
| Settings & help | [Billing · Bank verification](Billing-Bank-check.html) |
| Settings & help | [Billing · Payment declined](Billing-Payment-failed.html) |
| Settings & help | [Billing · Payment successful](Billing-Payment-success.html) |
| Settings & help | [Settings · Plan & billing (Monthly)](Settings-Billing-Paid.html) |
| Settings & help | [Billing · Update payment method](Billing-Update-card.html) |
| Settings & help | [Settings · Card updated](Settings-Billing-Card-updated.html) |
| Settings & help | [Billing · Change plan](Billing-Change-plan.html) |
| Settings & help | [Settings · Plan changed](Settings-Billing-Plan-changed.html) |
| Settings & help | [Billing · Cancel plan](Billing-Cancel.html) |
| Settings & help | [Settings · Cancellation scheduled](Settings-Billing-Cancel-scheduled.html) |
| Settings & help | [Settings · Payment failed (on hold)](Settings-Billing-On-hold.html) |
| Settings & help | [Billing · Update card and pay](Billing-Reactivate.html) |
| Settings & help | [Settings · Plan reactivated](Settings-Billing-Reactivated.html) |
| Settings & help | [Settings · Phone menu](Settings-Menu.html) |
