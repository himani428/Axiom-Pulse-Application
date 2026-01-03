
type User = {
  id: string
  email: string
  password: string
}

const users: User[] = []

export function createUser(email: string, password: string) {
  const exists = users.find(u => u.email === email)
  if (exists) throw new Error('User already exists')

  const user = {
    id: crypto.randomUUID(),
    email,
    password
  }

  users.push(user)
  return user
}

export function authenticateUser(email: string, password: string) {
  const user = users.find(
    u => u.email === email && u.password === password
  )
  return user || null
}
