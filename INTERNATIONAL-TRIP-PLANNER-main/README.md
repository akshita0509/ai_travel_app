# 🌍 International Trip Planner

A premium, full-featured travel organization and planning platform that enables travelers to seamlessly coordinate flights, accommodations, packing checklists, daily activities, budgets, documents, and transit options. Features interactive maps, built-in translation assistance, and real-time visa requirements.

![Project Banner](docs/images/banner.png)

---

## 🚀 Key Features

*   **🔐 Secure User Authentication**: Personalized traveler profiles, passwords hashed with bcrypt, and JSON Web Token (JWT) session security.
*   **📊 Comprehensive Trip Dashboard**: View upcoming, active, completed, or cancelled trips in a unified dashboard.
*   **🗺️ Interactive Destination Maps**: Explore and search locations, find key attractions, and pin activities directly onto a live map.
*   **📅 Dynamic Itinerary Planner**: Organize daily activities hour-by-hour, including specific notes and locations for each travel day.
*   **💳 Real-Time Budget & Expense Tracker**: Track costs across categories (Flights, Accommodation, Food, Shopping, etc.) with automatic totals.
*   **🛄 Smart Packing Checklist**: Categorized packing lists (Documents, Clothing, Electronics, Toiletries) to ensure you never leave essentials behind.
*   **🛃 Visa Advisory Advisor**: Get real-time advice on entry requirements, passports, and visa applications for different destinations.
*   **🎟️ Smart Bookings Hub**: Log and manage reservations for flights, hotels, activities, and car rentals.
*   **🗣️ Language Translation Aid**: Integrated translator support translating into over 90 different languages to assist you abroad.
*   **💬 Support & Emergency Chat**: Live feedback channel and instant access to embassy/emergency hotlines.

---

## 🛠️ Tech Stack

### Frontend (Client)
*   **Framework**: [React](https://react.dev/) (Vite-powered, ES Modules)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/) & PostCSS
*   **Icons**: [Lucide React](https://lucide.dev/)
*   **Routing & UI**: Custom modular views (Auth, Dashboard, Bookings, Budget, Itinerary, Maps)

### Backend (Server)
*   **Runtime**: [Node.js](https://nodejs.org/) & [Express.js](https://expressjs.com/)
*   **Database**: Agnostic implementation supporting [SQLite3](https://sqlite.org/) (default for local ease) and [PostgreSQL](https://www.postgresql.org/) (ready for production scaling)
*   **Authentication**: [JSON Web Token (JWT)](https://jwt.io/) & [bcryptjs](https://github.com/dcodeIO/bcrypt.js)
*   **File Uploads**: [Multer](https://github.com/expressjs/multer)

---

## ⚙️ Project Architecture & Database Schema

The database features 8 key tables maintaining relation integrity:

```mermaid
erDiagram
    USERS ||--o{ TRIPS : creates
    USERS ||--o{ FEEDBACK : submits
    TRIPS ||--o{ ITINERARIES : contains
    TRIPS ||--o{ EXPENSES : logs
    TRIPS ||--o{ PACKING-LIST : tracks
    TRIPS ||--o{ DOCUMENTS : stores
    TRIPS ||--o{ BOOKINGS : manages

    USERS {
        int id PK
        string email UK
        string password_hash
        string full_name
        string preferences
        timestamp created_at
    }
    TRIPS {
        int id PK
        int user_id FK
        string title
        string destination
        string start_date
        string end_date
        string cover_image
        string status
        timestamp created_at
    }
    ITINERARIES {
        int id PK
        int trip_id FK
        int day_number
        string activities "JSON Array"
        string notes
        timestamp created_at
    }
    EXPENSES {
        int id PK
        int trip_id FK
        string description
        real amount
        string currency
        string category
        string date
        timestamp created_at
    }
    PACKING-LIST {
        int id PK
        int trip_id FK
        string item_name
        string category
        boolean packed
        timestamp created_at
    }
    BOOKINGS {
        int id PK
        int trip_id FK
        string type "Flight/Hotel/Car/Activity"
        string provider
        string details
        real price
        string date
        string status
        string confirmation_number
        timestamp created_at
    }
```

---

## 🔄 Application Workflow

Here is how a traveler interacts with the **International Trip Planner** application workflow:

```mermaid
sequenceDiagram
    autonumber
    actor Traveler
    participant App as React Frontend
    participant API as Express API Server
    database DB as SQLite / PostgreSQL Database

    Traveler->>App: Register / Log In
    App->>API: POST /api/auth/login
    API->>DB: Query user records
    DB-->>API: Return User & Hash
    API-->>App: Return JWT Token & User Settings
    Note over App: Client stores JWT securely

    Traveler->>App: Create New Trip (e.g. "Paris Adventure")
    App->>API: POST /api/trips (with JWT)
    API->>DB: INSERT INTO trips
    DB-->>API: Confirm DB Write
    API-->>App: Return Trip Details

    rect rgb(20, 24, 33)
        Note over Traveler, DB: Travel Planning Cycle
        Traveler->>App: Add Daily Activities & Pin Locations
        App->>API: POST /api/itinerary
        API->>DB: Store Itinerary JSON

        Traveler->>App: Log Flight & Hotel Reservations
        App->>API: POST /api/bookings
        API->>DB: Write Booking Details

        Traveler->>App: Log Pre-trip Expenses (Flight cost, deposits)
        App->>API: POST /api/tracker
        API->>DB: Record Expense & Calculate Budget
    end

    Traveler->>App: Check Destination Entry Rules
    App->>API: GET /api/visa (or client advisory)
    API-->>App: Send entry guidelines & restrictions
    App-->>Traveler: Render Visa Advisory Dashboard
```

---

## 🚀 Getting Started

### Prerequisites
*   **Node.js** (v18.x or higher)
*   **npm** (bundled with Node)

For convenience on Windows environments, a portable Node.js version can be automatically configured.

### Quick Setup

1.  **Run the Setup Script**:
    Open PowerShell as Administrator in the project root directory and execute:
    ```powershell
    .\setup.ps1
    ```
    *This downloads portable Node.js (if not present), sets up path helpers, and prepares files.*

2.  **Install Dependencies & Start the Backend Server**:
    Run the server execution helper script:
    ```cmd
    run-server.bat
    ```
    *Or run manually:*
    ```bash
    cd server
    npm install
    npm start
    ```
    *The server will start at `http://localhost:5000` and automatically create the SQLite database file `trips.db`.*

3.  **Install Dependencies & Start the React Client**:
    Run the client execution helper script:
    ```cmd
    run-client.bat
    ```
    *Or run manually:*
    ```bash
    cd client
    npm install
    npm run dev
    ```
    *The client development server will run at `http://localhost:3000`.*

---

## 🧪 Testing & CI
This project features a continuous integration pipeline. Any pull requests or merges trigger tests for:
*   Client compilation and production bundling (`vite build`)
*   Server package compilation and installation integrity

Configure settings or view workflow details inside `.github/workflows/ci.yml`.

---

## 📄 License
This project is licensed under the MIT License. Feel free to use, modify, and build upon it!
