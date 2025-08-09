# 📝 Todo List App (Node.js + Express + EJS + PostgreSQL)

A simple, full-stack Todo List application built using **Node.js**, **Express**, **EJS**, and **PostgreSQL**.  
Supports adding, editing, and deleting tasks — with all data stored persistently in a PostgreSQL database.

---

## 🚀 Features

- Add new tasks
- Edit existing tasks inline
- Delete tasks instantly
- Persistent data with PostgreSQL
- Clean EJS templating
- Styled with static assets in `public/`

---

## 📂 Project Structure

├── public/ # Static files (CSS, JS, icons)
├── views/ # EJS templates
│ └── index.ejs
├── .env # Environment variables (not committed)
├── index.js # Main Express server
├── package.json
└── README.md

yaml
Copy
Edit

---

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **Frontend:** EJS templates
- **Database:** PostgreSQL
- **Styling:** CSS (served from `public/`)
- **Environment Variables:** dotenv

---

## 📦 Installation

Follow these steps to set up and run the project locally:

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/todo-list-app.git
    cd todo-list-app
    ```
2.  **Install dependencies**
    `bash
    npm install
3.**Create a .env file in the project root and add your PostgreSQL credentials:**
    `bash

        DB_USER=postgres
        DB_PORT=5432
        DB_PASSWORD=yourpassword
        DB_NAME=Todo
        DB_HOST=localhost

3.  **Set up the PostgreSQL database**
    ```bash
    Log in to PostgreSQL:
    CREATE DATABASE Todo;
    \c Todo;
    CREATE TABLE items (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL
    );
    ```
4.  **Run the application**
    ```bash
    npm install

    ```
