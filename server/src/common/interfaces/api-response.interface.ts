export interface ApiResponse<T> {
  status: number;
  errorCode: string | null;
  message: string;
  data: T;
  timestamp: string;
  path: string;
}

export interface ApiErrorResponse extends ApiResponse<null> {
  errors?: string[];
}
