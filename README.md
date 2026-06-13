# Customer Support CRM

A modern, responsive, and full-stack Customer Support CRM system designed to streamline customer ticket management. It features a dashboard with analytical stats, ticket searching and filtering, creation, and an admin view for updating ticket statuses and internal notes.

---

## Features

- **Create Tickets**: Easy-to-use form with input validations to submit customer support issues.
- **Search**: Dynamic, real-time client-side search across Ticket IDs, customer names, email addresses, and subject lines.
- **Filter**: Filter tickets dynamically by status (`Open`, `In Progress`, `Closed`).
- **Update Status**: Admin panel to update ticket status via simple dropdown selections.
- **Notes**: Maintain internal private notes per ticket for team collaboration.
- **Analytics Overview**: Visually appealing dashboard showing live counts for total, open, in-progress, and closed tickets.

---

## Tech Stack

- **Frontend**: React (Vite), Tailwind CSS (Inter Google Font)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose ODM)
- **API Communication**: Axios

---

## Screenshots

### Main Dashboard
![Dashboard Screenshot](./dashboard.png)

---

## Folder Structure

```text
support-crm/
├── backend/
│   ├── config/             # DB configurations
│   ├── controllers/        # Express route handlers
│   ├── models/             # Mongoose schemas
│   ├── routes/             # Express API router endpoints
│   ├── utils/              # Utility helpers (e.g., ticket ID generator)
│   ├── server.js           # Express app setup & entry point
│   └── .env                # Server configuration & MongoDB URI
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable layout and filter elements
│   │   ├── pages/          # Dashboard, Create, and Details views
│   │   ├── services/       # Axios API config
│   │   ├── App.jsx         # Routing & primary wrapper
│   │   └── main.jsx        # App entry point
│   ├── index.html          # Shell layout & Google Font scripts
│   └── tailwind.config.js  # Extended font styles & custom config
└── README.md
```

---

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **GET** | `/api/tickets` | Retrieve all tickets |
| **GET** | `/api/tickets/:ticketId` | Retrieve a single ticket by ticket ID |
| **POST** | `/api/tickets` | Create a new support ticket |
| **PUT** | `/api/tickets/:ticketId` | Update a ticket's status and internal notes |

---

## Installation

### Prerequisites
- Node.js installed (v16+)
- MongoDB connection URI (local or MongoDB Atlas)

### 1. Setup Backend
```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create a .env file and add your MongoDB connection URI:
# MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/supportcrm
# PORT=5000

# Start server in development mode
npm run dev
```

### 2. Setup Frontend
```bash
# Navigate to frontend folder
cd ../frontend

# Install dependencies
npm install

# Start Vite development server
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) (or the port shown in terminal) in your browser.

---

## Future Improvements

- **User Authentication & Roles**: Separate login panels for customers and support staff.
- **Real-time Notifications**: WebSockets (Socket.io) to instantly alert admins of new tickets.
- **Email integration**: Automated emails to customers upon ticket creation and status updates.
- **SLA Tracking**: Visual countdown markers showing time left to resolve tickets.
- **Attachment Uploads**: Allow users to drag and drop logs, images, or screenshots into tickets.
