import React from 'react'

export default function StudentTable({ students }) {
  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle">
        <thead className="table-light">
          <tr>
            <th>Student ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s.studentId}>
              <td><code>{s.studentId}</code></td>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.course}</td>
              <td>
                <span className={"badge " + (s.status === 'Active' ? 'bg-success' : 'bg-secondary')}>{s.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {students.length === 0 && (
        <div className="text-center text-muted py-4">No students match your filters.</div>
      )}
    </div>
  )
}
