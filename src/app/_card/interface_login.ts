export interface FailLogin{
statusMsg: string
  message: string
}


export interface sucessLogin {
  message: string
  user: UserLogin
  token: string
}

export interface UserLogin {
  name: string
  email: string
  role: string
}
