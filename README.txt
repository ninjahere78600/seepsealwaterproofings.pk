SEEPSEAL WATERPROOFINGS — WEBSITE PACKAGE

FILES
- index.html: Original full website design restored and rebranded. Original navigation, hero, all service sections, buttons, animations, quote form, Insights cards, article modal and Insights Studio are retained.
- admin.html: Firebase administrator dashboard for articles and quote enquiries.
- firebase.js: Firebase web-app configuration.
- original-website-backup.html: untouched original SW Waterproofing source backup.

IMPORTANT LOCAL TESTING
Do not double-click index.html or admin.html. Firebase uses JavaScript modules, which browsers block on file:// URLs.
1. Extract this folder.
2. Open the SeepSeal_Website folder in VS Code.
3. Install/enable the Live Server extension if needed.
4. Right-click admin.html and choose Open with Live Server.
5. The address should begin with http://127.0.0.1:5500/ or http://localhost:5500/ (not file://).
6. Sign in using the Firebase Email/Password admin account.
7. Open index.html from the same Live Server origin to test the public site.

If login still does not work, press F12, open Console, and send the first red error. Also send the full address shown in the browser.

FIREBASE
Project: seep-seal-waterproofings
Auth: Email/Password
Admin authorization: admins/{Firebase Auth UID}, role="admin", active=true
Firestore collections: articles, quotes, admins
The website reads only published articles. The admin dashboard manages articles and enquiries.

CLOUDINARY
Cloud name: tps8cdh1
Unsigned upload preset: seepseal-waterproofing
The admin dashboard uses the configured unsigned preset for article cover images.

SECURITY NOTES
Firebase web config is public by design. Never place a service-account key or Cloudinary API secret in these files. Firestore rules must remain enabled and published. Client-side validation is not a security boundary.

ORIGINAL DESIGN
The public page is based on the original uploaded website file. Its design and original UI features were retained; the admin dashboard is separate and linked from the navigation. The legacy Insights Studio remains available using the original ?studio=1 URL switch, while the main admin dashboard is at admin.html.
