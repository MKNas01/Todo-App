# 📝 Todo App (React Native + Convex + Expo)

A simple cross-platform Todo application built using **React Native (Expo)** and **Convex backend** for real-time data sync and cloud storage.

---

## 🚀 Features
- Create, update, and delete todos in real-time
- Uses Convex backend for data storage
- Responsive UI built with Expo and React Native
- Deployable to Android (APK / AAB)
- Built with EAS Build system

---

## ⚙️ Setup Instructions

### 1. Clone the Repository
```bash
git clone https://github.com/<your-username>/Todo-App.git
cd Todo-App
2. Install Dependencies
bash
Copy code
npm install
3. Create Environment File
Create a .env.local file in the root directory and add:

bash
Copy code
# Convex Development Deployment
CONVEX_DEPLOYMENT=dev:flexible-flamingo-42

# Convex URL (Change to your prod URL if deploying)
EXPO_PUBLIC_CONVEX_URL=https://flexible-flamingo-42.convex.cloud
If you later deploy to production, replace it with:

bash
Copy code
EXPO_PUBLIC_CONVEX_URL=https://incredible-lyrebird-542.convex.cloud
🛠️ Build Commands
Run locally (Expo Go)
bash
Copy code
npx expo start
Run development build
bash
Copy code
eas build -p android --profile preview
Run production build
bash
Copy code
eas build -p android --profile production
☁️ Convex Setup Steps
Install Convex CLI

bash
Copy code
npm install -g convex
Login to Convex

bash
Copy code
npx convex login
Initialize Convex in your project

bash
Copy code
npx convex dev
This will create a local convex/ folder for functions and schema.

Deploy to Production

bash
Copy code
npx convex deploy
Choose your production deployment (e.g., incredible-lyrebird-542).

📦 Folder Structure
css
Copy code
Todo-app/
├── app.json
├── App.tsx
├── convex/
│   ├── schema.ts
│   ├── todo.ts
│   └── _generated/
├── src/
│   ├── components/
│   └── screens/
│       └── TodoScreen.tsx
├── assets/
│   ├── icon.png
│   ├── splash-icon.png
│   └── adaptive-icon.png
├── .env.local
└── package.json
🧩 Tech Stack
React Native (Expo)

Convex Backend

EAS Build

TypeScript

👨‍💻 Author
Muhammed Kabiru Nasiru