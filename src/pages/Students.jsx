import React, { useEffect, useMemo, useState } from 'react'
import { fetchStudents } from '../lib/api.js'
import StudentTable from '../components/StudentTable.jsx'

export default function Students() {
  const [students, setStudents] = useState([])
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('ALL')
  const [course, setCourse] = useState('ALL')

  useEffect(() => {
    (async () => {
      const data = await fetchStudents()
      setStudents(data)
    })()
  }, [])

  const filtered = useMemo(() => {
    return students.filter(s => {
      const q = query.toLowerCase()
      const matchQ = [s.name, s.email, s.studentId, s.course].join(' ').toLowerCase().includes(q)
      const matchStatus = status === 'ALL' ? true : s.status === status
      const matchCourse = course === 'ALL' ? true : s.course === course
      return matchQ && matchStatus && matchCourse
    })
  }, [students, query, status, course])

  const uniqueCourses = useMemo(() => Array.from(new Set(students.map(s => s.course))), [students])

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <div className="d-flex flex-wrap gap-2 align-items-center mb-3">
          <input className="form-control" style={{maxWidth: 320}} placeholder="Search by name, email, id..." value={query} onChange={e=>setQuery(e.target.value)} />
          <select className="form-select" style={{maxWidth: 180}} value={status} onChange={e=>setStatus(e.target.value)}>
            <option value="ALL">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
          <select className="form-select" style={{maxWidth: 220}} value={course} onChange={e=>setCourse(e.target.value)}>
            <option value="ALL">All Courses</option>
            {uniqueCourses.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <StudentTable students={filtered} />
      </div>
    </div>
  )
}
