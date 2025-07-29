# Firebase Authentication Setup Guide

## 🔧 How to Set Up Firebase Authentication

### Step 1: Create a Firebase Project

1. **Go to Firebase Console**: Visit [https://console.firebase.google.com/](https://console.firebase.google.com/)

2. **Create a new project**:
   - Click "Create a project"
   - Enter project name: "Fashion Genie AI"
   - Enable Google Analytics (optional)
   - Click "Create project"

### Step 2: Enable Authentication

1. **In your Firebase project**:
   - Go to "Authentication" in the left sidebar
   - Click "Get started"

2. **Enable Email/Password authentication**:
   - Click on "Sign-in method" tab
   - Click "Email/Password"
   - Enable "Email/Password"
   - Click "Save"

3. **Enable Google authentication**:
   - Click on "Sign-in method" tab
   - Click "Google"
   - Enable "Google"
   - Add your authorized domain (localhost for development)
   - Click "Save"

### Step 3: Get Your Firebase Config

1. **Go to Project Settings**:
   - Click the gear icon next to "Project Overview"
   - Select "Project settings"

2. **Add a web app**:
   - Click "Add app" (</>) icon
   - Choose "Web"
   - Enter app nickname: "Fashion Genie Web"
   - Click "Register app"

3. **Copy the config**:
   - Copy the firebaseConfig object
   - Replace the config in `src/firebase/config.ts`

### Step 4: Update Firebase Config

Replace the config in `src/firebase/config.ts` with your actual Firebase config:

```typescript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id"
};
```

### Step 5: Test Authentication

1. **Start the development server**:
   ```bash
   npm run dev
   ```

2. **Test the authentication**:
   - Go to the login page
   - Try creating an account
   - Try logging in with Google
   - Check the Firebase console to see users

## 🔍 Troubleshooting

### Common Issues:

1. **"Firebase: Error (auth/invalid-api-key)"**:
   - Check your API key in the config
   - Make sure you're using the correct project

2. **"Firebase: Error (auth/unauthorized-domain)"**:
   - Add localhost to authorized domains in Firebase console
   - Go to Authentication > Settings > Authorized domains

3. **Google Sign-in not working**:
   - Enable Google authentication in Firebase console
   - Add your domain to authorized domains

### Security Rules:

For production, make sure to:
- Set up proper security rules
- Add your production domain to authorized domains
- Configure proper CORS settings

## 📝 Important Notes

- **Development**: Use localhost for testing
- **Production**: Add your production domain to authorized domains
- **Security**: Never commit Firebase config to public repositories
- **Environment Variables**: Use environment variables for production

## 🚀 Next Steps

Once Firebase is set up:
1. Users can create accounts with email/password
2. Users can sign in with Google
3. Authentication state is managed automatically
4. User information is displayed in the navbar
5. Logout functionality works properly 