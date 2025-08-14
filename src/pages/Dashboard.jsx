import React, { useEffect, useState } from 'react'
import { fetchStudents } from '../lib/api.js'

export default function Dashboard() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    (async () => {
      const data = await fetchStudents()
      setCount(data.length)
    })()
  }, [])

  return (
    <div className="row g-4">
      <div className="col-12">
        <div className="card shadow-sm">
          <div className="card-body">
            <h1 className="h3">Welcome to Quorium Consulting</h1>
            <p className="text-muted">Manage your student data with a clean and responsive UI.</p>
          </div>
        </div>
      </div>
      <div className="col-md-4">
        <div className="card shadow-sm">
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h2 className="h5 mb-1">Total Students</h2>
                <div className="display-6">{count}</div>
              </div>
              <span className="badge bg-primary-subtle text-primary status-badge">Live data</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
