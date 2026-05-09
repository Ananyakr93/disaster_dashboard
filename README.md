# ReliefGrid - Emergency Response Platform

ReliefGrid is an AI-assisted disaster resource coordination platform designed to bridge the gap between AI-driven damage assessments and on-the-ground volunteer mobilization. 

This repository contains the **Frontend Dashboard**, built to seamlessly integrate with a Python-based autonomous agent stack (Layer 2) for automated resource allocation and verification.

![ReliefGrid Dashboard Concept](https://img.shields.io/badge/Status-Beta-accent)
![Built with React](https://img.shields.io/badge/Built_with-React_18-blue)
![Styled with Tailwind](https://img.shields.io/badge/Styled_with-TailwindCSS-38BDF8)

## 🌟 Core Features

- **Public Needs Dashboard:** A real-time, filterable view of verified resource and rescue needs that allows volunteers to claim tasks.
- **Admin Operations Console:** A secure gateway for coordination officers to review, approve, or decline AI-generated resource allocations before they are published.
- **Live Activity Feed:** A unified system log that tracks agent decisions, admin approvals, and volunteer commitments in real-time.
- **Incident Management:** Trigger the backend AI pipeline to verify new disaster events (e.g., floods, cyclones) via social media and drone footage parsing.
- **Volunteer Task Flow:** End-to-end task claiming mechanism for immediate on-the-ground coordination.

## 🛠️ Technology Stack

- **Framework:** [React 18](https://react.dev/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Routing:** React Router v6
- **Typography:** DM Sans, DM Mono, DM Serif Display (Google Fonts)

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Ananyakr93/disaster_dashboard.git
   cd disaster_dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **View the application**
   Open `http://localhost:5173` in your browser.

## 🏗️ Architecture & Backend Integration

The frontend currently operates using a robust mock data layer (`src/services/api.js`) that accurately simulates network latency, async operations, and the exact data schemas expected by the backend agents.

**Data Normalization:** 
The application's data models (Need Cards) are strictly normalized to expect `quantity` and `tool_name` payload keys, ensuring 1:1 parity with the Python allocation agents.

**Upcoming Integration Path:**
1. Replace `src/services/api.js` with `axios` or `fetch` calls to the FastAPI wrapper.
2. Implement WebSockets for the Live Activity Feed.
3. Migrate from the 10-second polling loops to React Query or SSE for state synchronization.

## 🔐 Admin Access
To access the Operations Console during local development:
1. Navigate to `/admin/login`
2. Enter the PIN: `relief2026`

## 📄 License
This project is proprietary and intended for hackathon/evaluation purposes. All rights reserved.
