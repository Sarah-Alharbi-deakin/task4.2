# SIT725 Week 4 — Task Manager Project

## Project Overview
This project demonstrates a **Task Manager web application** that integrates a **backend server** with a **MongoDB database**.  

The goal is to move data handling from static arrays (Week 3) to a **persistent database** and expose **RESTful API endpoints** for dynamic interaction.  

The project uses **Docker** to simplify setup and ensure consistent environment across machines.

---

## Features
- **View Tasks**: Fetch tasks from MongoDB and display as cards on the front-end.
- **Add Tasks**: Submit new tasks via a form; tasks are stored in the database.
- **REST API**:  
  - `GET /api/tasks` → Retrieve all tasks  
  - `POST /api/tasks` → Add a new task
- **Dockerized Environment**: Node.js + MongoDB run in separate containers for easy setup.
- **Responsive Design**: Front-end uses Materialize CSS for modern styling.

---

## Technologies Used
- **Node.js** v20  
- **Express.js**  
- **MongoDB** (via Docker container)  
- **Mongoose** (MongoDB ODM)  
- **Docker & Docker Compose**  
- **Materialize CSS**  
- **jQuery** for AJAX calls  

---

## Project Structure
