# WhatsApp Clone

live demo

https://whatsapnit.netlify.app/

A full-stack WhatsApp web clone built with the MERN stack.

---

## 📁 Folder Structure

```
whatsappClone/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── index.js
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
├── whatsapp-web-ui/
│   ├── src/
│   │   ├── components/
│   │   ├── store/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── index.js
│   ├── public/
│   ├── package.json
│   └── README.md
│
└── README.md
```

---

## 🛠️ Tech Stack

- **Frontend:** React, Redux Toolkit, Tailwind CSS, React Icons
- **Backend:** Node.js, Express.js, MongoDB, Mongoose
- **Other:** REST API, WebSockets, CORS

---

## 🚀 Backend Setup

1. **Clone the repository:**

   ```bash
   git clone https://github.com/nitin-sharma-7/whatapp_backend.git
   cd whatapp_backend
   ```

2. **Create a `.env` file:**

   - Copy `.env.example` to `.env` and fill in all required variables:
     ```
     MONGO_URI=your_mongodb_connection_string
     JWT_SECRET=your_jwt_secret
     PORT=5000
     ```
   - Add any other variables as needed.

3. **Install dependencies:**
   ```bash
   npm install
   ```
4. **upload the payload or run the webhook:**

```bash
node utils/process.js
```

5. **Start the backend server:**
   ```bash
   npm run dev
   ```
   The backend will run on `http://localhost:5000` by default.

---

## 💻 Frontend Setup

1. **Navigate to the frontend folder:**

   ```bash
   git clone https://github.com/nitin-sharma-7/whatsapp_frontend.git

   ```

2. **Create a `.env` file (if needed):**

   - Example:
     ```
     REACT_APP_API_URL=http://localhost:5000
     ```

3. **Install dependencies:**

   ```bash
   npm install
   ```

4. **Start the frontend app:**
   ```bash
   npm start
   ```
   The frontend will run on `http://localhost:3000` by default.

---

## 📦 Environment Variables

- **Backend:**
  - `MONGO_URI`
  - `JWT_SECRET`
  - `PORT`
- **Frontend:**
  - `REACT_APP_API_URL`

---

## 📝 Notes

- Make sure MongoDB is running locally or provide a cloud connection string.
- Both servers must be running for full functionality (real-time chat, authentication, etc.).
- For development, CORS is enabled on the backend.

---

## 🤝 Contributing

Feel free to fork the repo and submit
