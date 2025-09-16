# Cruise Ship Management Web App

This project is a web application for managing cruise ship services for voyagers. It includes login authentication, ordering systems, and reservation features using Firebase.

---

## Setup Instructions

### 1. Firebase Project Setup

1. Go to [Firebase Console](https://console.firebase.google.com/).
2. Click **Add project** and follow the prompts to create a new project.
3. In the project dashboard, go to **Authentication** > **Sign-in method**.
4. Enable **Email/Password** sign-in provider.
5. Go to **Firestore Database** and create a new Firestore database in production or test mode.
6. Go to **Project settings** > **General** and find your Firebase SDK config object.
7. Replace the placeholder config in `app.js` with your actual Firebase config.

### 2. Creating Test Users

1. In Firebase Console, go to **Authentication** > **Users**.
2. Click **Add user**.
3. Create test users with emails like `voyager1@cruiseship.com` and passwords.
4. Use the Voyager ID part (before @) as the login ID in the app.

### 3. Running the App Locally

1. Open the project folder in your code editor.
2. Open `index.html` in a browser (e.g., via Live Server extension or directly).
3. Use the test user credentials to log in.
4. Navigate through the dashboard and test ordering and reservation features.

### 4. Deploying to Firebase Hosting

1. Install Firebase CLI if not installed:
   ```
   npm install -g firebase-tools
   ```
2. Login to Firebase:
   ```
   firebase login
   ```
3. Initialize Firebase Hosting in your project folder:
   ```
   firebase init hosting
   ```
   - Select your Firebase project.
   - Set `public` directory to your project folder (e.g., `CruiseShipManagement`).
   - Choose to configure as a single-page app if desired.
4. Deploy the app:
   ```
   firebase deploy
   ```
5. Your app will be live at the provided Firebase Hosting URL.

---

If you need help with any of these steps, please let me know!
