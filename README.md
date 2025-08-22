# Helpdesk Ticketing System – MERN + JWT Auth

## 📌 Overview
This is a simple Helpdesk Ticketing System built using **Node.js, Express, MongoDB, and JWT authentication**.  
It allows users to:
- Register and login  
- Create support tickets  
- Admins can assign tickets to agents  
- Agents/Admins can update ticket status  

---

## ⚙️ Tech Stack
- **Backend:** Node.js + Express  
- **Database:** MongoDB (Atlas)  
- **Auth:** JWT + bcrypt  
- **Tools:** Nodemon, VSCode REST/ Postman  

---

## 🚀 Getting Started

### 1. Clone the repo
```bash
git clone <your-repo-link>
cd wexa-helpdesk/server
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env` file in the `server` folder:

```env
PORT=8080
MONGO_URI=your-mongodb-atlas-uri
JWT_SECRET=your-secret-key
```

(👉 Do not commit this file. Add `.env` to `.gitignore`.)

### 4. Run server
```bash
npm run dev
```

Server will start at:  
👉 `http://localhost:8080`

---

## 📖 API Endpoints

### 🔐 Auth Routes

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "Koushik",
  "email": "koushik@example.com",
  "password": "123456"
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "koushik@example.com",
  "password": "123456"
}
```

✅ Returns a **JWT token**.

---

### 🎫 Ticket Routes

#### Create Ticket (User)
```http
POST /api/tickets
Authorization: Bearer <user-token>
Content-Type: application/json

{
  "title": "Login Issue",
  "description": "I cannot log into my account."
}
```

#### Assign Ticket (Admin)
```http
PUT /api/tickets/assign/:ticketId
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "assignedTo": "<agent-user-id>"
}
```

#### Update Ticket Status
```http
PUT /api/tickets/status/:ticketId
Authorization: Bearer <agent-or-admin-token>
Content-Type: application/json

{
  "status": "in-progress"
}
```

---

## ✅ Sample Workflow
1. Register a **user** and an **agent**.  
2. Register an **admin** (or update a user role in DB).  
3. Login → get **JWT token**.  
4. User creates a ticket.  
5. Admin assigns ticket to an agent.  
6. Agent updates ticket status.

---

## 📂 Project Structure
```
server/
│── src/
│   ├── config/
│   ├── models/
│   │   └── User.js
│   │   └── Ticket.js
│   ├── routes/
│   │   └── authRoutes.js
│   │   └── ticketRoutes.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   └── index.js
│── .env.example
│── package.json
│── README.md
```

---

## 👨‍💻 Author
**Bypuri Sai Narayana Koushik**  
B.Tech CSE, NIT Calicut  
