# Gemini API Setup Guide

## 🔧 How to Fix the API Key Issue

The error you're seeing is because the provided API key is invalid or has expired. Here's how to get a new, valid API key:

### Step 1: Get a New API Key

1. **Go to Google AI Studio**: Visit [https://makersuite.google.com/app/apikey](https://makersuite.google.com/app/apikey)

2. **Sign in with your Google account** (if not already signed in)

3. **Create a new API key**:
   - Click "Create API Key"
   - Choose "Create API Key in existing project" or create a new project
   - Copy the generated API key (it will look like: `AIzaSyC...`)

### Step 2: Update Your Environment File

1. **Open the `.env` file** in your project root:
   ```
   project/.env
   ```

2. **Replace the placeholder** with your new API key:
   ```
   VITE_GEMINI_API_KEY=your_new_api_key_here
   ```

   Example:
   ```
   VITE_GEMINI_API_KEY=AIzaSyC1234567890abcdefghijklmnopqrstuvwxyz
   ```

### Step 3: Restart the Development Server

1. **Stop the current server** (Ctrl+C in terminal)
2. **Start it again**:
   ```bash
   npm run dev
   ```

### Step 4: Test the Chatbot

1. **Navigate to the "How It Works" page**
2. **Click the chat bubble** in the bottom-right corner
3. **Try asking a question** like "Hello" or "How does Fashion Genie work?"

## 🔍 Troubleshooting

### If you still get API errors:

1. **Check API Key Format**: Make sure it starts with `AIzaSy` and is about 39 characters long
2. **Verify API Key**: Test it in the Google AI Studio playground
3. **Check Quota**: Ensure you haven't exceeded your API quota
4. **Enable API**: Make sure the Gemini API is enabled in your Google Cloud project

### Common Issues:

- **"API Key not found"**: The key is invalid or expired
- **"Quota exceeded"**: You've used up your free tier quota
- **"API not enabled"**: The Gemini API isn't enabled in your project

## 📝 Important Notes

- **Keep your API key secure**: Don't commit it to public repositories
- **Free tier limits**: Google provides a free tier with usage limits
- **Environment variables**: The `.env` file is automatically ignored by git
- **Development vs Production**: Use different API keys for development and production

## 🚀 Next Steps

Once you have a valid API key:

1. The chatbot will work immediately
2. Users can ask fashion questions
3. The AI will provide helpful responses about Fashion Genie
4. You can customize the AI's responses by modifying the prompt in `Chatbot.tsx`

## 📞 Support

If you continue to have issues:
1. Check the browser console for detailed error messages
2. Verify your API key works in the Google AI Studio playground
3. Ensure your Google Cloud project has billing enabled (if needed) 