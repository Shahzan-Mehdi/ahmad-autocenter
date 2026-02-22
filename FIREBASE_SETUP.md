# Firebase Setup Guide

To resolve the errors you are seeing, you need to configure your Firebase project.

## 1. Enable Google Sign-In (Fixes `auth/operation-not-allowed`)
1.  Go to the [Firebase Console](https://console.firebase.google.com/).
2.  Select your project **ahmed-autoparts**.
3.  Go to **Authentication** > **Sign-in method**.
4.  Click on **Google**.
5.  Toggle **Enable**.
6.  Click **Save**.

## 2. Create Firestore Index (Fixes `The query requires an index`)
The error message in your console provides a direct link to create the required index.
1.  Look at the error in your browser console:
    `The query requires an index. You can create it here: https://console.firebase.google.com/v1/r/project/ahmed-autoparts/...`
2.  **Click that link.**
3.  It will open the Firebase Console with the index pre-configured.
4.  Click **Create Index**.
5.  Wait for the status to change from "Building" to "Enabled" (this may take a few minutes).

Once these steps are done, refresh your application and try again.
