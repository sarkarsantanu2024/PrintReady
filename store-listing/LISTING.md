# PrintReady: Google Play listing

Copy each block into Play Console. Every text field is within Play's limits.

## Files to upload

| What | File |
|---|---|
| App bundle | `android/app/build/outputs/bundle/release/app-release.aab` |
| App icon 512×512 | `store-listing/icon-512.png` |
| Feature graphic 1024×500 | `store-listing/feature-graphic.png` |
| Phone screenshots (1080×1920) | `store-listing/screenshots/01-home.png` … `05-done.png` |

Package name: `in.co.nexvoratechnologies.printready`
The upload key is in `G:/1.AI-project/APP-Signing-Details/printready-android-signing/`. Keep a copy of that folder; without it you can't update the app.

**How to rebuild after a change:** `npm run android`, then in `android/` run `gradlew.bat bundleRelease`. Raise `versionCode` in `android/app/build.gradle` for every new upload.

## What the Play app is

The Play app is built from the same code as the website, in Play mode (`npm run build:play`):

- free, with no login, no plans, no prices and no payment
- works offline; nothing leaves the phone
- no Verifiable QR, reports or student database, because they need the server
- no built-in MindMantra logo or name: each institute types its own header and uploads its own logo
- a **Try a sample card** button opens a bundled card for a made-up student, so anyone, including Google's reviewer, can see it work without their own PDF

## Store listing

**App name** (30 max)
```
PrintReady: ID Card Print Sheet
```

**Short description** (80 max)
```
Turn ID-card PDFs into print-ready A4 sheets with crop marks. Free and offline.
```

**Full description** (4000 max)
```
PrintReady takes ID-card PDFs and lays them out ten to an A4 sheet, with crop marks, ready to print and cut.

HOW IT WORKS
1. Pick up to 10 ID-card PDFs from your phone.
2. PrintReady reads the photo and the details on each card: name, centre, phone, address and guardian.
3. Type your institute's name, tagline and website, upload your logo and choose the colours.
4. Check every card in the live preview. Fix a detail or change a photo if you need to.
5. Make the PDF and save it, share it on WhatsApp, or send it straight to a printer.

PRINT-ENGINEERED
• Every card is exactly 88 × 56 mm
• Ten cards fill one A4 sheet, with corner crop marks for cutting
• Print at 100% (actual size) and the cards come out the right size

PRIVATE AND OFFLINE
• Works with no internet connection
• Your PDFs and the cards made from them never leave your phone
• No account, no sign-up, no ads

TRY IT FIRST
Tap "Try a sample card" to see a made-up card turned into a print-ready sheet.

PrintReady reads ID-card PDFs that show the labels Name, Center Name, Phone No, Address and Guardians Name, with a photo on the left.
```

**App category:** Productivity
**Tags:** Productivity, Business, Education
**Contact email:** sarkarsantanu69@gmail.com
**Privacy policy URL:** https://www.nexvoratechnologies.co.in/apps/printready/privacy.html

## App content (Policy section)

**App access:** "All functionality is available without special access". There is no login. To try it without your own PDF, tap **Try a sample card** on the first screen.

**Ads:** No.

**Target audience:** 18 and over. It is a tool for schools, coaching centres and print shops, not for children.

**Content rating questionnaire:** Category "Utility, productivity, communication or other". Answer No to every question.

**News / Government / Financial features / Health:** No to each.

**Account deletion:** not needed, because the app has no accounts.

## Data safety

Answer: **"No, the app does not collect or share any of the required user data types."**

This is true because nothing leaves the phone. Play counts as "collected" only data sent off the device. The PDFs are opened from files the user picks and processed on the phone. The only thing stored is the user's own card header (logo, name, colours), and that stays on the phone. When the user shares a PDF, Android's share sheet sends it where they choose; that is the user's own action, not the app collecting data.

- Data encrypted in transit: there is none in transit.
- Users can request deletion: not applicable, because there is no account or server. Clearing the app's storage removes everything.

## Payments policy

The Play app has no prices, plans, payment or activation codes. Nothing else needs changing.

## Before you publish: two things to decide

1. **The website's Supabase project no longer exists.** `zukkgupsbbgaqvukbklk.supabase.co` returns "non-existent domain", so the website's logins, paid plans, codes and QR verification don't work. The Play app doesn't use Supabase, so it isn't affected. If you bring the website back, fix the database first:
   - passwords are stored in plain text
   - `pr_renewal_list`, `pr_account_info`, `pr_update_profile` and the `pr_admin_*` functions are open to anyone with the public key
   - the Super Admin password is in the website's JavaScript
2. **The app is free with no monthly limit.** The website's Free plan has a limit of 10 PDFs a month. In the Play app there is no plan to upgrade to, so it has no limit. If you'd rather have a limit, say so and it can be added back.
