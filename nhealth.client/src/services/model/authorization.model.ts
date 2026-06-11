// login

export type LoginReq = {
  username: string;
  password: string;
  system_name: string;
}

export type LoginRes = {
  is_authenticated: boolean;
  access_token?: string;
  message?: string[];
}

// change password portal

export type ChangePasswordReq = {
  oldPassword?: string;
  password?: string;
  confirmPassword?: string;
}

// forgot password

export type ForgotPasswordReq = {
  email?: string
}

// reset password

export type ResetPasswordReq = {
  token?: string;
  password?: string
  confirmPassword?: string;
}