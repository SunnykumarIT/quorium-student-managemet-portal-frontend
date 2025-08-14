export function transformUserToStudent(u, course, status='Active') {
  const studentId = String(u.id).padStart(5, '0')
  return {
    studentId,
    name: [u.firstName, u.lastName].filter(Boolean).join(' '),
    email: u.email,
    course: course,
    status: status
  }
}
