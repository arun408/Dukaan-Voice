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
│   └── package.json
├── src/
├── .gitignore
├── README.md
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js and npm
- A Supabase project
- A Sarvam AI API key

### 1. Clone the Repository

```bash
git clone https://github.com/arun408/Dukaan-Voice.git
cd Dukaan-Voice
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Install Backend Dependencies

```bash
cd server
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `server` folder:

```env
SARVAM_API_KEY=your_sarvam_api_key
```

Configure the Supabase project URL and anon/publishable key using the environment variable names expected by `src/supabase.js`.

**Important:** Never commit API keys or other secret credentials to GitHub.

### 5. Start the Backend

From the `server` folder, run:

```bash
node index.js
```

The backend runs at:

```text
http://localhost:5000
```

### 6. Start the Frontend

Open a second terminal in the project root and run:

```bash
npm run dev
```

Vite runs the frontend at:

```text
http://localhost:5173
```

## Project Vision

Our vision is to make everyday business management more accessible to India's small shop owners through simple interfaces, local language support, and voice-first interactions.

**Built for Bharat 🇮🇳**

## Author

Arun Pratap Singh

GitHub: https://github.com/arun408

## License

This project currently uses the ISC license declared in its package configuration.