# FreshDrop Grocery Demo

A mobile-first grocery ordering demo built with React, Vite, Tailwind CSS, Framer Motion, React Router, and Firebase Firestore.

## Run Locally

```bash
npm install
npm run dev
```

## Firebase

Create a Firebase project, enable Firestore, then copy `.env.example` to `.env` and fill in the values.

Orders are stored in the `orders` collection with realtime listeners for the worker dashboard and customer tracking screens.
