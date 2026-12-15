# Expense Tracker

A small app for recording income and expenses, then filtering and summarizing them. This is a personal/academic project, not a production deployment.

## Stack

- React 18 and Create React App (`react-scripts` 5)
- Redux Toolkit
- React Router 6
- Mantine 5
- Cloud Firestore through the Firebase modular JS SDK (v9)
- Moment

## Features

- Register and log in with an email and password
- Add, edit, and delete transactions
- Filter by type and by the last 7, 30, or 365 days
- Switch between a transaction table and a basic analytics view (counts and totals by type and category)

## Authentication

Sign-in is not Firebase Authentication. Register and login read and write a `users` collection in Firestore:

- The password is encrypted with AES (`crypto-js`) and the hardcoded key `expensetracker`, then stored on the user document.
- Login loads that document, decrypts the password, and compares it with the form value.
- On success the app stores `{ name, email, id }` in `localStorage`. Transactions are stored at `users/{id}/transactions`, where `id` is the Firestore document id.

The key is in the client source, so anyone who can read the code or the user documents can recover the password. `crypto-js` is also unmaintained. Do not register with a password you use anywhere else.

A migration to Firebase Authentication (email/password) is in progress. It will key each user's transactions by the auth uid, stop writing passwords to Firestore, and add security rules so a user can only read and write their own data. That work needs Firebase console changes before it can be used, and accounts created by the current AES scheme will not carry over.

## Local setup

Node.js 22 and npm. From the repo root:

```bash
npm ci
npm start
```

Open http://localhost:3000.

The Firebase web config is committed in `src/firebaseConfig.js` (project `expensetracker-979ae`). There is no `.env` file. Web API keys are public by design; they do not protect the data. This repo does not include Firestore security rules, so what the client can read and write depends on the rules already deployed for that project. Building and running the app does not require any Firebase console changes.

```bash
npm run build
npm test
```

`npm run build` completes. GitHub Actions runs `npm ci` and `npm run build` on pull requests.

`npm test` fails. `src/App.test.js` is still the Create React App placeholder: it renders `App` without a Redux `Provider` and looks for a "learn react" link this app does not have.

## Known limitations

- Password storage is the reversible AES scheme above, not Firebase Auth. There is no logout, password reset, or email verification.
- "Custom Range" appears in the frequency filter, but the query never applies a custom from/to date.
- Routes are registered as `/Login` and `/Register`. The links and the signed-out redirect use `/login` and `/register`. React Router treats those as different paths.
