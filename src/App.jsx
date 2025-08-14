import React from 'react'
import { NavLink } from 'react-router-dom'

export default function App({ children }) {
  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container">
          <a className="navbar-brand" href="/"><span>Quorium</span> • Student Management</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="nav">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item"><NavLink to="/" className="nav-link">Dashboard</NavLink></li>
              <li className="nav-item"><NavLink to="/students" className="nav-link">Students</NavLink></li>
              <li className="nav-item"><NavLink to="/add" className="nav-link">Add Student</NavLink></li>
            </ul>
          </div>
        </div>
      </nav>
      <main className="container py-4">{children}</main>
    </div>
  )
}
