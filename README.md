# Expense Tracker

A small app for recording income and expenses, then filtering and summarizing them. This is a personal/academic project, not a production deployment.

## Stack

- React 18 and Create React App (`react-scripts` 5)
- Redux Toolkit
- React Router 6
- Mantine 5
- Firebase Authentication and Cloud Firestore through the modular JS SDK (v9)
- Moment

## Features

- Register and log in with an email and password
- Add, edit, and delete transactions
- Filter by type and by the last 7, 30, or 365 days
- Switch between a transaction table and a basic analytics view (counts and totals by type and category)

## Authentication

Register and login use Firebase Authentication email/password (`createUserWithEmailAndPassword`, `signInWithEmailAndPassword`). The password is not written to Firestore. The display name is stored on the Auth profile. Transactions are stored at `users/{uid}/transactions`, where `uid` is the Firebase Auth user id. Signed-in state comes from `onAuthStateChanged`, not `localStorage`.

`firestore.rules` allows a signed-in user to read and write only the `users/{uid}` document and its `transactions` subcollection. That file is not applied until it is published. See the console steps below.

This replaces the previous scheme, which stored an AES ciphertext of the password in Firestore under the hardcoded key `expensetracker`. Those accounts are not Firebase Auth users.

## Before the app can sign in

The web config in `src/firebaseConfig.js` already points at project `expensetracker-979ae`. There is no `.env` file. Building the app does not need console access. Signing in and loading transactions does. In the [Firebase console](https://console.firebase.google.com/) for that project:

1. Open **Security > Authentication**, then the **Sign-in method** tab. Enable the **Email/password** provider and click **Save**.
2. Open **Databases & Storage > Firestore > Rules**. Replace the editor contents with `firestore.rules` from this repo and click **Publish**. Rules can take a minute to apply to new queries.

Until those two steps are done, sign-up fails with `auth/operation-not-allowed` if Email/Password is off, and Firestore reads and writes follow whatever rules are already deployed.

Old `users` documents still hold password ciphertext. After the new rules are published, clients can no longer read them (the document id is not an auth uid). Delete those documents from the Firestore data viewer once you no longer need them. The old key is still in git history.

## Local setup

Node.js 22 and npm. From the repo root:

```bash
npm ci
npm start
```

Open http://localhost:3000. Web API keys in the committed config are public by design; `firestore.rules` is what limits access.

```bash
npm run build
npm test
```

`npm run build` completes. GitHub Actions runs `npm ci` and `npm run build` on pull requests.

`npm test` fails. `src/App.test.js` is still the Create React App placeholder: it renders `App` without a Redux `Provider` and looks for a "learn react" link this app does not have.

## Breaking change for existing users

Accounts created before this change cannot log in. They exist only as Firestore documents, not as Firebase Auth users. Each person has to register again. Their old transactions stay under `users/{oldDocumentId}/transactions` and do not show up under the new auth uid. Nothing is migrated.

A previous `localStorage` `user` value is ignored.

## Known limitations

- There is no logout, password reset, or email verification.
- "Custom Range" appears in the frequency filter, but the query never applies a custom from/to date.
- Filtered transaction queries (type plus a date range) can require a composite Firestore index. If a query fails, the browser console error from Firestore includes a link to create that index.
