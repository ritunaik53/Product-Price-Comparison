# Product Price Comparison

A full-stack web application designed to simplify online shopping by collecting and comparing product prices across different e-commerce platforms. The project combines web scraping, backend APIs, and a user-friendly frontend to help users make more informed purchasing decisions.

## Overview

Product Price Comparison (PPC) is a web-based platform that brings product pricing information together in one place.

The application integrates a React frontend with a Node.js and Express backend, while dedicated web scraping modules collect product information from supported e-commerce sources.

The project demonstrates the practical application of full-stack development, web automation, API integration, and database management.

## Key Components

- **Product Price Comparison:** Collects and presents product pricing information for comparison.
- **Web Scraping:** Uses browser automation to retrieve product information from e-commerce websites.
- **Backend API:** Handles application requests and communication between the frontend and database.
- **Database Integration:** Uses MongoDB to store and manage application data.
- **Price Alerts:** Includes backend functionality for price alert management.
- **User Interface:** Provides a frontend for interacting with the comparison platform.

## Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Web Scraping | Puppeteer |
| API Communication | REST APIs |
| Email Integration | SendGrid, Nodemailer |
| Development Tools | VS Code, Git, GitHub |

## Project Structure

```text
Product-Price-Comparison/
│
├── backend/
│   ├── config/              # Database configuration
│   ├── cron/                # Scheduled background tasks
│   ├── routes/              # API routes
│   ├── index.js             # Backend entry point
│   └── package.json         # Backend dependencies
│
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── App.jsx          # Main application component
│   │   └── ...
│   ├── public/              # Static assets
│   └── package.json         # Frontend dependencies
│
├── Role3- Scraping/
│   └── scrapers/            # E-commerce scraping modules
│
└── README.md
```

## Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Install the following before starting:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- [MongoDB](https://www.mongodb.com/)
- [Git](https://git-scm.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/ritunaik53/Product-Price-Comparison.git
```

Navigate into the project directory:

```bash
cd Product-Price-Comparison
```

### 2. Configure the Backend

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` directory and configure the required environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
EMAIL_MODE=your_email_mode
SENDGRID_API_KEY=your_sendgrid_api_key
```

Replace the placeholder values with your own configuration. Keep this file private and never commit credentials to GitHub.

Start the backend:

```bash
npm start
```

The backend runs locally on port `5000` by default.

### 3. Configure the Frontend

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
npm run dev
```

Vite will provide a local development URL, typically:

```text
http://localhost:5173
```

### 4. Configure Web Scraping

Navigate to the scraping directory:

```bash
cd "Role3- Scraping"
npm install
```

Refer to the scripts defined in its `package.json` to run the required scraping modules.

## Environment Configuration

The application uses environment variables for sensitive configuration, including:

- MongoDB connection details.
- Backend port configuration.
- Email service settings.
- API credentials.

Never upload `.env` files, database passwords, or API keys to a public repository.

## Future Improvements

- Expand support for additional e-commerce platforms.
- Improve product matching across different websites.
- Enhance price history tracking and visualization.
- Improve automated price alert notifications.
- Optimize scraping performance and reliability.
- Deploy the frontend and backend to production hosting.

## Project Information

**Project:** Product Price Comparison (PPC)  
**Category:** Full-Stack Web Development  
**Repository:** [GitHub – Product-Price-Comparison](https://github.com/ritunaik53/Product-Price-Comparison)

Developed as a practical project exploring web development, automation, data collection, and product price comparison.