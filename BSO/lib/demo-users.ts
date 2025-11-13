// Demo users for authentication
// In production, these would come from the database
// Password: password123
// Hash: $2a$10$YQvJ8p2chDXP2LHcqKPh.OPST9/PgBkqquzi.Ss7KIUgO2t0jWMUi

export const DEMO_USERS = {
  students: [
    {
      id: 'student-1',
      email: 'student@uta.edu',
      name: 'Student User',
      role: 'STUDENT',
      password: '$2a$10$YQvJ8p2chDXP2LHcqKPh.OPST9/PgBkqquzi.Ss7KIUgO2t0jWMUi', // password123
    },
  ],
  alumni: [
    {
      id: 'alumni-1',
      email: 'alumni@example.com',
      name: 'Alumni User',
      role: 'ALUMNI',
      password: '$2a$10$YQvJ8p2chDXP2LHcqKPh.OPST9/PgBkqquzi.Ss7KIUgO2t0jWMUi', // password123
    },
  ],
  admins: [
    {
      id: 'admin-1',
      email: 'admin@bso.uta.edu',
      name: 'Admin User',
      role: 'ADMIN',
      password: '$2a$10$YQvJ8p2chDXP2LHcqKPh.OPST9/PgBkqquzi.Ss7KIUgO2t0jWMUi', // password123
    },
  ],
}
