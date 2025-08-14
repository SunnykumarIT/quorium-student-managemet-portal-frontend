import { transformUserToStudent } from './transform.js'

const COURSES = ['Computer Science', 'Business Administration', 'Data Science', 'Design']

export async function fetchStudents() {
  const res = await fetch('https://dummyjson.com/users')
  const json = await res.json()
  const base = (json.users || []).map(u => {
    const course = COURSES[u.id % COURSES.length]
    const status = (u.id % 3 === 0) ? 'Inactive' : 'Active'
    return transformUserToStudent(u, course, status)
  })
  const local = JSON.parse(localStorage.getItem('addedStudents') || '[]')
  return [...local, ...base]
}

export { transformUserToStudent }
