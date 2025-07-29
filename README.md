# Fashion Genie - AI-Powered Personal Styling Platform

A modern React TypeScript application that provides AI-powered personal styling recommendations using the Gemini API.

## Features

### Core Features
- **AI-Powered Outfit Generation**: Upload photos and get personalized outfit recommendations
- **Virtual Try-On**: Preview outfits before purchasing
- **Style Analysis**: AI analyzes body shape, complexion, and preferences
- **Shopping Integration**: Direct links to purchase recommended items

### New Chatbot Feature
- **AI Assistant**: Integrated Gemini-powered chatbot for fashion advice
- **Platform Support**: Get help with Fashion Genie features and usage
- **Style Guidance**: Receive personalized styling tips and recommendations
- **Real-time Chat**: Interactive chat interface with instant responses

### Authentication Features
- **Firebase Authentication**: Secure user authentication with email/password
- **Google Sign-in**: One-click login with Google accounts
- **User Management**: User profiles and session management
- **Protected Routes**: Secure access to user-specific features

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **AI Integration**: Google Generative AI (Gemini)
- **Authentication**: Firebase Authentication
- **Build Tool**: Vite

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd Fashion-Genie/project
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
Create a `.env` file in the project root:
```
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

4. Start the development server
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

## Chatbot Usage

The chatbot is available on the "How It Works" page and provides:

- **Fashion Advice**: Ask for styling tips and outfit suggestions
- **Platform Help**: Get information about Fashion Genie features
- **Personalized Guidance**: Receive recommendations based on your style preferences
- **Real-time AI Responses**: Powered by Google's Gemini AI model

### How to Use the Chatbot

1. Navigate to the "How It Works" page
2. Click the chat bubble icon in the bottom-right corner
3. Type your question or request
4. Receive instant AI-powered responses

### Example Questions

- "What should I wear for a job interview?"
- "How does Fashion Genie work?"
- "What are the best colors for my skin tone?"
- "Can you help me style a casual outfit?"

## Project Structure

```
src/
├── components/
│   ├── Chatbot.tsx          # AI chatbot component
│   ├── Footer.tsx           # Footer component
│   └── Navbar.tsx           # Navigation component
├── pages/
│   ├── HowItWorks.tsx       # How it works page (with chatbot)
│   ├── About.tsx            # About page
│   ├── Contact.tsx          # Contact page
│   └── ...                  # Other pages
└── context/
    └── AuthContext.tsx      # Authentication context
```

## API Configuration

The chatbot uses the Google Generative AI (Gemini) API. Make sure to:

1. Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Add it to your `.env` file as `VITE_GEMINI_API_KEY`
3. The API key is used securely in the Chatbot component

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Adding New Features

1. Create new components in `src/components/`
2. Add new pages in `src/pages/`
3. Update routing in `App.tsx` if needed
4. Test thoroughly before committing

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions about the Fashion Genie platform, you can:
- Use the integrated chatbot on the "How It Works" page
- Contact the development team
- Check the documentation for common issues 