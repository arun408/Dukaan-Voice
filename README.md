# Dukaan Voice 🇮🇳

**A Voice-First Business Assistant for India's Small Shop Owners**

Dukaan Voice is a multilingual, voice-first business management application designed to help small shop owners manage their daily business operations through a simple and accessible interface.

It brings essential shop management activities into one place, reducing the effort required to track sales, inventory, customer credit, and expenses.

## The Problem

Many small shop owners in India still manage their daily business operations manually or across separate tools. Tracking sales, monitoring stock, managing customer credit, and understanding business performance can be time-consuming.

Language and digital accessibility can also make traditional business software difficult to use.

## Our Solution

Dukaan Voice provides a simple business dashboard with multilingual capabilities and voice-based assistance, helping shop owners manage everyday operations more easily.

## Key Features

- **Dashboard:** View business performance and important shop metrics.
- **Sales Management:** Record sales and track transactions.
- **Inventory Management:** Add, update, search, and monitor product stock.
- **Udhaar Management:** Track customer credit and payments.
- **Expense Management:** Record and monitor business expenses.
- **Reports:** Review business activity and sales insights.
- **Multilingual Support:** Designed for Indian language accessibility.
- **Voice Assistance:** Speech recognition and speech generation using Sarvam AI.
- **Translation & Transliteration:** Support for multilingual text processing.

## Technology Stack

### Frontend
- React 19
- Vite
- JavaScript
- CSS
- Fuse.js

### Backend
- Node.js
- Express
- Multer
- CORS
- dotenv

### Database & Authentication
- Supabase
- Supabase Authentication
- Supabase Database with Row Level Security (RLS)

### AI & Voice Services
- Sarvam AI Speech-to-Text
- Sarvam AI Translation
- Sarvam AI Transliteration
- Sarvam AI Text-to-Speech

## Project Structure

```text
Dukaan-Voice/
├── public/
├── server/
│   ├── index.js
│   ├── package.json
│   └── Dockerfile
├── src/
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── vite.config.js
```

## Getting Started

There are two ways to run Dukaan Voice: using Docker (recommended) or using Node.js manually.

## Option 1: Run with Docker (Recommended)

### Prerequisites

- Docker Desktop installed and running.

### 1. Clone the Repository

```bash
git clone https://github.com/arun408/Dukaan-Voice.git
```

### 2. Open the Project Folder

```bash
cd Dukaan-Voice
```

### 3. Build and Start the Application

```bash
docker compose up --build -d
```

### 4. Open the Application

Open your browser and visit:

```text
http://localhost:3000
```

### 5. Stop the Application

```bash
docker compose down
```

### Docker Environment Configuration

The application supports a demo mode that can start without Supabase or Sarvam AI credentials.

For full functionality:

- Configure Supabase project credentials using the environment variables expected by `src/supabase.js`.
- Configure `SARVAM_API_KEY` for AI-powered voice, translation, and speech services.

Never commit API keys or secret credentials to GitHub.

## Option 2: Run Manually with Node.js

### Prerequisites

- Node.js and npm
- A Supabase project (for authentication and cloud data storage)
- A Sarvam AI API key (for AI voice services)

### 1. Clone the Repository

```bash
git clone https://github.com/arun408/Dukaan-Voice.git
cd Dukaan-Voice
```

### 2. Install Frontend Dependencies

From the project root:

```bash
npm install
```

### 3. Install Backend Dependencies

```bash
cd server
npm install
```

### 4. Configure Backend Environment Variables

Create a `.env` file inside the `server` folder:

```env
SARVAM_API_KEY=your_sarvam_api_key
```

### 5. Configure Frontend Environment Variables

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Use your own Supabase project credentials.

### 6. Start the Backend

From the `server` folder:

```bash
npm start
```

The backend runs at:

```text
http://localhost:5000
```

### 7. Start the Frontend

Open a second terminal in the project root:

```bash
npm run dev
```

Vite runs the frontend at:

```text
http://localhost:5173
```

## Security

- Environment files containing secrets are excluded from Git using `.gitignore`.
- Never commit API keys, database credentials, or other private information.
- Use your own Supabase and Sarvam AI credentials when configuring the application.

## Project Vision

Our vision is to make everyday business management more accessible to India's small shop owners through simple interfaces, local language support, and voice-first interactions.

**Built for Bharat 🇮🇳**

## Author

**Arun Pratap Singh**

- GitHub: https://github.com/arun408
- Project Repository: https://github.com/arun408/Dukaan-Voice
- Demo Video: https://youtu.be/Ej_n4ecOaMM

## License

This project currently uses the ISC license declared in its package configuration.
