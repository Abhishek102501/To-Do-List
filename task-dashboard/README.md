# TaskFlow 🚀

A premium, production-ready Task Management Dashboard built with **React**, **Tailwind CSS**, and **Framer Motion**. Featuring an "AI-Enhanced" task entry system and a fully responsive, modern SaaS design.

## ✨ Features

- **Modern SaaS UI**: A clean, "Linear-style" design with glassmorphism effects and smooth animations.
- **🧠 AI Task Assistant**: Input tasks in natural language (e.g., *"urgent meeting tomorrow"*) and let the AI automatically clean the title, set priority, extract dates, and categorize the task.
- **📱 Fully Responsive**: Seamless experience across Mobile, Tablet, and Desktop with a collapsible sidebar and optimized grid layouts.
- **📊 Analytics & Insights**: Track your productivity with visual completion rates, priority breakdowns, and activity feeds.
- **🛡️ Local-First Reliability**: Robust local storage persistence with automatic image compression for profile pictures.
- **🌗 Dark Mode Aesthetics**: Deep purple and blue theme designed for high focus and reduced eye strain.

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite
- **Styling**: Tailwind CSS (Custom Design System)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Charts**: Recharts
- **State Management**: React Context API & Hooks
- **Persistence**: Browser LocalStorage with Backend Sync support

## 🚀 Getting Started

### Prerequisites
- Node.js (v16.0.0 or higher)
- npm or yarn

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/Abhishek102501/To-Do-List.git
   ```
2. Navigate to the project directory:
   ```bash
   cd task-dashboard
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:3000`.

## 📖 Key Components

- **`MainLayout.jsx`**: The core structural component handling responsiveness and navigation.
- **`TaskModal.jsx`**: The centralized entry point for tasks, powered by the AI Assistant utility.
- **`aiAssistant.js`**: The logic engine for natural language processing and task enhancement.
- **`AuthContext.jsx`**: Manages user session state and profile persistence.

## 📝 License
This project is licensed under the MIT License.

---
Built with ❤️ by [Abhishek Dubey](https://github.com/Abhishek102501)