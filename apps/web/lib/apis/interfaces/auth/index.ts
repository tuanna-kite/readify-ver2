export interface ISignUpData {
  email: string
  password: string
  passwordConfirmation: string
  firstName: string
  lastName: string
}

export interface ISignUpResponse {
  firstName: string
  lastName: string
  email: string
  password: string
  id: string
  createdAt: string
  updatedAt: string
  deletedAt: any
  emailVerified: boolean
  role: string
}
