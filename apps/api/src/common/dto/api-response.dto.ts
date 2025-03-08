export class ApiResponseDto<T> {
  status: 'success' | 'error';
  message: string;
  data?: T; // ✅ Generic type, can be any response data

  constructor(status: 'success' | 'error', message: string, data?: T) {
    this.status = status;
    this.message = message;
    this.data = data;
  }
}
