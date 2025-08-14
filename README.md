# Quorium Consulting — Student Management (Frontend)

React + Vite + Bootstrap implementation for the **Frontend Option**.

## Quick Start
```bash
cd frontend-react
npm install
npm run dev
```
Open the URL shown by Vite (default: http://localhost:5173).

## Features
- **Dashboard**: total student count + welcome message.
- **Students List**: searchable + filterable table (status & course).
- **Add Student**: form to add students locally (stored in `localStorage`).
- **Data Source**: fetched from `https://dummyjson.com/users` and transformed into:
  ```json
  {"studentId": "00001", "name": "John Doe", "email": "john@doe.com", "course": "Data Science", "status": "Active"}
  ```

## Notes
- This frontend consumes DummyJSON directly. For persistence, connect it to the backend.
- Include screenshots after running:
  - Dashboard.png
  - Students.png
  - AddStudent.png
