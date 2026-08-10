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

export const descargarConstanciaPDF = async (id: string): Promise<void> => {
  const token = localStorage.getItem('token');
  const res = await fetch(`${API_BASE}/certificates/${id}/pdf`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });

  if (!res.ok) {
    const data = await res.json().catch(() => null);
    throw new Error(data?.mensaje || 'Error al descargar la constancia');
  }

  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `constancia-${id}.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

export const login = (usuario: string, password: string) =>
  request<LoginResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ usuario, password }),
  });
