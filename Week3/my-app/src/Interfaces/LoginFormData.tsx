interface LoginFormData {
  username: string;
  password: string;
  rememberMe?: boolean;
}

interface ApiResponse<T>{
  success: boolean;
  data?: T;
  error?: string;
}

interface LoginResponse{
  token: string;
  userId: string;
  username: string;
}

export type {LoginFormData, ApiResponse, LoginResponse};