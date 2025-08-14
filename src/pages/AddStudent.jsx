import React, { useState } from 'react'
import { fetchStudents, transformUserToStudent } from '../lib/api.js'

export default function AddStudent() {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '',
    course: 'Computer Science',
    status: 'Active'
  })
  const [added, setAdded] = useState(null)

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async (e) => {
    e.preventDefault()
    // In this frontend-only version, we generate a local student record.
    const fakeUser = {
      id: Date.now(),
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email
    }
    const student = transformUserToStudent(fakeUser, form.course, form.status)
    const existing = JSON.parse(localStorage.getItem('addedStudents') || '[]')
    localStorage.setItem('addedStudents', JSON.stringify([student, ...existing]))
    setAdded(student)
    e.target.reset()
  }

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <div className="card shadow-sm">
          <div className="card-body">
            <h2 className="h4 mb-3">Add Student</h2>
            <form onSubmit={onSubmit} className="row g-3">
              <div className="col-md-6">
                <label className="form-label">First Name</label>
                <input className="form-control" name="firstName" required onChange={onChange} />
              </div>
              <div className="col-md-6">
                <label className="form-label">Last Name</label>
                <input className="form-control" name="lastName" required onChange={onChange} />
              </div>
              <div className="col-md-6">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" name="email" required onChange={onChange} />
              </div>
              <div className="col-md-3">
                <label className="form-label">Course</label>
                <select className="form-select" name="course" value={form.course} onChange={onChange}>
                  <option>Computer Science</option>
                  <option>Business Administration</option>
                  <option>Data Science</option>
                  <option>Design</option>
                </select>
              </div>
              <div className="col-md-3">
                <label className="form-label">Status</label>
                <select className="form-select" name="status" value={form.status} onChange={onChange}>
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>
              <div className="col-12 d-flex gap-2">
                <button className="btn btn-primary">Add</button>
                {added && <span className="text-success align-self-center">Student <b>{added.name}</b> added locally!</span>}
              </div>
              <p className="text-muted mt-2 mb-0"><small>This demo adds students to localStorage (frontend-only). Use the backend API for persistence.</small></p>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
