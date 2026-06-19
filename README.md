# Verifai - AI-Powered Content Verification Platform 🔍

<div align="center">
  <img src="/public/Thumbnail 1.png" alt="Verifai Thumbnail" width="400" />
  <p align="center">
    <strong>Combat misinformation with advanced AI-powered content verification</strong>
  </p>
</div>

## 🌟 Features

### Core Functionality
- 🤖 **Advanced AI Analysis**
  - Real-time content credibility assessment
  - Multi-language support (English, Hindi, Gujarati, Marathi)
  - Sentiment and bias detection
  - Readability scoring

- 🔍 **Comprehensive Verification**
  - Cross-reference with trusted news sources
  - Citation analysis and validation
  - Timeline consistency checking
  - Source credibility scoring

- 📊 **Detailed Analytics**
  - Content statistics and metrics
  - Emotional tone analysis
  - Keyword extraction
  - Reading time estimation

### User Experience
- 🎨 **Modern Interface**
  - Clean, intuitive design
  - Responsive layout for all devices
  - Dark/light mode support
  - Smooth animations

- 🗣️ **Accessibility**
  - Voice input support
  - Text-to-speech capabilities
  - Multi-language interface
  - Screen reader compatibility

### Content Analysis Tools
- 📰 **Article Analysis**
  - Image-based text extraction
  - Article credibility scoring
  - Source verification
  - Fact-checking

- 📱 **Social Media Integration**
  - Community feed
  - Post analysis
  - Collaborative verification
  - Share analysis results

- 📈 **News Monitoring**
  - Real-time news analysis
  - Source credibility tracking
  - Save and bookmark articles
  - Trending topics analysis


## Architecture Diagram

![Architecture Diagram](public/Verifai%20Flowchart.png)

## 🛠️ Tech Stack

### Frontend
- ⚛️ React 18.3.1
- 📘 TypeScript
- ⚡ Vite
- 🎨 Tailwind CSS
- 🎪 Radix UI Components
- 🎬 Framer Motion

### AI & ML
- 🧠 Google Gemini AI
- 🔍 OCR Capabilities

### Authentication & Database
- 🔥 Firebase Authentication
- 🗄️ Firestore Database
- 🔐 Secure Data Storage

### State Management & Utilities
- 🌐 i18next
- 📝 React Markdown
- 📊 Various Data Processing Libraries

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm 9+
- Google Gemini API key
- Serper API key (for live search)
- Firebase project

### Installation



2. **Install Dependencies**
```bash
npm install
```

3. **Environment Setup**
Create a `.env` file in the root directory:
```env
VITE_GEMINI_API_KEY=your_gemini_api_key
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
VITE_SERPER_API_KEY=your_serper_api_key

After setup of the env variable you have to set up the rules and indexes in the firebase database console.
```

4. **Start Development Server**
```bash
npm run dev
```

5. **Build for Production**
```bash
npm run build
```

## 🤝 Contributing



## 🙏 Acknowledgments

- Google Gemini AI for powering content analysis
- The React and Vite communities
- Open source libraries and tools used in this project


---

<div align="center">
  <p>Built with ❤️ by SuPrazo Tech</p>
</div>