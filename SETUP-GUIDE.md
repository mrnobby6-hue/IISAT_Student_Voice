# IISAT Student Voice: setup (free plans)

## Preview first (optional)
The pages must run from a web server (double-clicking the file will not work).
Upload the folder as in step 4. Until you add your Firebase settings, it runs in demo mode.

## 1. Create the Firebase project
1. Open https://console.firebase.google.com and create a project (Analytics not needed).
2. Project settings > Your apps > Web (</>) > register the app.
3. Copy apiKey, authDomain, projectId and appId into config.js.

## 2. Turn on Gmail login
Authentication > Get started > Sign-in method > Google > Enable.

## 3. Create the database
1. Firestore Database > Create database > Production mode.
2. Open the Rules tab, paste everything from firestore.rules, and Publish.
3. Replace your-admin@gmail.com with your own Gmail in BOTH config.js and the rules.

## 4. Put the website online
1. Open https://app.netlify.com/drop and drag in the whole project folder (create a free account to keep the site).
2. Copy your site address.
3. In Firebase: Authentication > Settings > Authorized domains > add that domain (without https://).

## 5. Use it
- Students: your-site-address/index.html
- Admin: your-site-address/admin.html
- In the admin page, type the total enrolled students to get the percentage,
  download the QR image for posters, and click Download Excel.

## Test before printing the QR code
Submit once from a phone with a different Gmail, then check that it appears in the admin page
and in the downloaded Excel file.

## Good to know
- Any Google account can submit, so check roll numbers against your student list before quoting the percentage.
- Each account can submit only once.
- Get permission from university management before collecting student data, and limit who has admin access.
