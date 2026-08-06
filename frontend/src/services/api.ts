const API_BASE = '/api';

async function request<T>(url: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem('token');
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${url}`, {
    ...options,
    headers,
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.mensaje || 'Error en la solicitud');
  }

  return data;
}

export interface CertificateData {
  nombre: string;
  apellido: string;
  email: string;
  cedula: string;
  carrera: string;
  cuatrimestre: string;
  motivo: string;
}

export interface CertificateResponse {
  _id: string;
  referencia: string;
  nombre: string;
  apellido: string;
  email: string;
  cedula: string;
  carrera: string;
  cuatrimestre: string;
  motivo: string;
  totalPagado: number;
  fechaCreacion: string;
}

export interface LoginResponse {
  token: string;
  usuario: {
    id: string;
    usuario: string;
    nombre: string;
  };
}

export const crearSolicitud = (data: CertificateData) =>
  request<{ mensaje: string; data: CertificateResponse }>('/certificates', {
    method: 'POST',
    body: JSON.stringify(data),
  });

export const obtenerSolicitudes = (busqueda?: string) => {
  const params = busqueda ? `?busqueda=${encodeURIComponent(busqueda)}` : '';
  return request<{ data: CertificateResponse[] }>(`/certificates${params}`);
};

export const obtenerSolicitud = (id: string) =>
  request<{ data: CertificateResponse }>(`/certificates/${id}`);

export const login = (usuario: string, password: string) =>
  request<LoginResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ usuario, password }),
  });
