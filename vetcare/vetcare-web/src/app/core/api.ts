import { HttpErrorResponse } from '@angular/common/http';

export const API = 'http://localhost:8080/api';

export function errorMessage(e: HttpErrorResponse, fallback = 'Erro inesperado'): string {
  if (e.status === 0) return 'Servidor indisponível';
  return e.error?.message || fallback;
}