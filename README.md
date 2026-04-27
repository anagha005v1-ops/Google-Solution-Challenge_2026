# ServeSphere

ServeSphere is a next-generation Smart Resource Allocation and Volunteer Coordination platform built for the Google Solution Challenge 2026. Designed with a striking cyberpunk aesthetic, it connects community needs with volunteers through intelligent AI matching.

## 🚀 Features

- **Cyberpunk UI**: A highly immersive, futuristic dark interface with neon accents and micro-animations.
- **Volunteer Registration Portal**: Operatives (volunteers) can register their alias, skillsets, and availability.
- **NGO Dashboard**: A centralized matrix for NGOs to broadcast real-time critical needs and SOS signals.
- **AI Neural Matching**: Powered by **Google's Gemini API**, automatically pairing the right volunteers to the right tasks based on compatibility algorithms.
- **Real-Time Data Sync**: Powered by **Firebase Firestore**, ensuring all network nodes receive instantaneous updates.

## 🛠️ Tech Stack

- **Frontend**: React (Vite), React Router
- **Styling**: Vanilla CSS (Custom Cyberpunk Theme)
- **Backend/Database**: Firebase Firestore
- **AI Integration**: Google GenAI SDK (Gemini 2.5 Flash)
- **Icons**: Lucide React

## ⚙️ Setup Instructions

### Prerequisites
- Node.js installed
- A Firebase Project
- A Google Gemini API Key

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/anagha005v1-ops/Google-Solution-Challenge_2026.git
   cd Google-Solution-Challenge_2026
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Configuration:**
   Create a `.env` file in the root directory and add your keys:
   ```env
   VITE_FIREBASE_API_KEY=your_firebase_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
   VITE_FIREBASE_APP_ID=your_firebase_app_id
   VITE_GEMINI_API_KEY=your_gemini_api_key
   ```

4. **Run the local development server:**
   ```bash
   npm run dev
   ```

## 🌐 Deployment (Firebase Hosting)

1. **Install Firebase CLI:**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase:**
   ```bash
   firebase login
   ```

3. **Initialize Firebase in the project:**
   ```bash
   firebase init hosting
   ```
   *Select the existing project, use `dist` as the public directory, configure as a single-page app (Yes), and don't overwrite `index.html`.*

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Deploy:**
   ```bash
   firebase deploy
   ```

## 🛡️ License

This project is licensed under the MIT License.
