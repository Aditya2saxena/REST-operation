# 📝 Quora Posts CRUD

A Quora-inspired RESTful CRUD web application built with **Node.js**, **Express.js**, and **EJS**. This project demonstrates server-side rendering, RESTful routing, and complete CRUD (Create, Read, Update, Delete) functionality.

---

## 🚀 Features

- ✨ Create new posts
- 📖 View all posts
- 🔍 View individual post details
- ✏️ Edit existing posts
- 🗑️ Delete posts
- 🆔 Unique post IDs using UUID
- 🔄 RESTful routing with Method Override
- 🎨 Server-side rendering using EJS templates

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| Node.js | Runtime Environment |
| Express.js | Backend Framework |
| EJS | Template Engine |
| HTML5 | Markup |
| CSS3 | Styling |
| UUID | Unique ID Generation |
| Method Override | Support PUT/PATCH/DELETE Requests |

---

## 📁 Project Structure

```text
Quora-Posts-CRUD/
│
├── public/
│   └── style.css
│
├── views/
│   ├── index.ejs
│   ├── new.ejs
│   ├── show.ejs
│   └── edit.ejs
│
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/Aditya2saxena/Quora-Posts-CRUD.git
```

### 2. Navigate to the project

```bash
cd Quora-Posts-CRUD
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the application

```bash
node index.js
```

### 5. Open in your browser

```text
http://localhost:8080/posts
```

---

## 📸 Application Preview

### Home Page

Displays all available posts with options to:

- View Details
- Edit Post
- Delete Post
- Create New Post

*(Add screenshots here)*

---

## 📌 RESTful Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | /posts | Display all posts |
| GET | /posts/new | Show create form |
| POST | /posts | Create a new post |
| GET | /posts/:id | View a single post |
| GET | /posts/:id/edit | Show edit form |
| PATCH | /posts/:id | Update a post |
| DELETE | /posts/:id | Delete a post |

---

## 📚 Learning Outcomes

This project helped me understand:

- Express.js Routing
- RESTful API Design
- CRUD Operations
- Server-Side Rendering with EJS
- Dynamic Route Parameters
- Middleware
- UUID Generation
- Method Override
- Form Handling
- MVC Concepts (Basic)

---

## 🔮 Future Improvements

- MongoDB Database Integration
- User Authentication
- Login & Registration
- Bootstrap Responsive UI
- Flash Messages
- Search Functionality
- User Profiles
- Like & Comment System
- Image Upload
- Deployment on Render

---

## 👨‍💻 Author

**Aditya Saxena**

B.Tech Computer Science Student

Passionate about Full Stack Web Development, Backend Development, and Problem Solving.

---

## ⭐ Support

If you found this project helpful, consider giving it a ⭐ on GitHub.
