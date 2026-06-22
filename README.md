# Premium Academic Peer Review Platform

A modern, highly polished, and interactive frontend application designed to manage the entire lifecycle of academic peer reviews. Built with React and TypeScript, this platform offers dedicated, role-based portals for Authors, Editors, and Reviewers.

## ✨ Features

* **Author Portal**: Submit new manuscripts, track submission history, view decision letters, and respond to revision requests with an interactive modal system.
* **Editor Dashboard**: Manage the submission queue, assign reviewers, view analytics, and adjust platform settings.
* **Reviewer Interface**: Keep track of assigned reviews, submit detailed feedback via a comprehensive review form, and manage profile preferences.
* **Premium UI/UX**: Implements a sleek "glassmorphism" design, dynamic background animations, and interactive components using Framer Motion.
* **Static Content**: Complete landing page, documentation, API references, support pages, and a career portal.

## 🚀 Tech Stack

* **Frontend Framework**: React 18 with TypeScript
* **Build Tool**: Vite
* **Styling**: Tailwind CSS (with custom utility classes and animations)
* **Routing**: React Router DOM
* **Animations**: Framer Motion
* **Icons**: Lucide React

## 📦 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/Hafsa2122/Academic-Peer-Review-Management-Platform.git
   ```

2. Navigate into the project directory:
   ```bash
   cd Academic-Peer-Review-Management-Platform
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to `http://localhost:5173`.

## 📂 Project Structure

```
src/
├── components/
│   ├── dashboard/      # Reusable cards, charts, and dashboard widgets
│   ├── layout/         # Navigation bars, footers, and page wrappers
│   └── ui/             # Core UI elements (Buttons, Modals, Toasts, Inputs)
├── pages/
│   ├── author/         # Author-specific views (Submissions, Revisions, etc.)
│   ├── editor/         # Editor-specific views (Queue, Analytics, etc.)
│   ├── reviewer/       # Reviewer-specific views (Review Form, Assignments)
│   ├── Landing.tsx     # Main entry point and homepage
│   └── StaticPages.tsx # Docs, About, Blog, Contact, etc.
└── utils/              # Helper functions and hooks
```

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page if you want to contribute.

## 📝 License

This project is licensed under the MIT License.
