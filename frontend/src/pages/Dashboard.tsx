import { useState, useEffect, useCallback } from 'react';
import { obtenerSolicitudes, login, descargarConstanciaPDF, type CertificateResponse } from '../services/api';

interface UsuarioSesion {
  id: string;
  usuario: string;
  nombre: string;
}

export default function Dashboard() {
  const [solicitudes, setSolicitudes] = useState<CertificateResponse[]>([]);
  const [busqueda, setBusqueda] = useState('');
  const [loading, setLoading] = useState(true);
  const [usuario, setUsuario] = useState<UsuarioSesion | null>(null);
  const [detalle, setDetalle] = useState<CertificateResponse | null>(null);
  const [loginUsuario, setLoginUsuario] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const usuarioStr = localStorage.getItem('usuario');

    if (token && usuarioStr) {
      try {
        setUsuario(JSON.parse(usuarioStr));
      } catch {
        setUsuario(null);
      }
    } else {
      setUsuario(null);
    }
  }, []);

  const cargarSolicitudes = useCallback(async (q?: string) => {
    setLoading(true);
    try {
      const res = await obtenerSolicitudes(q);
      setSolicitudes(res.data);
    } catch {
      localStorage.removeItem('token');
      localStorage.removeItem('usuario');
      setUsuario(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (usuario) {
      cargarSolicitudes();
    }
  }, [usuario, cargarSolicitudes]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    cargarSolicitudes(busqueda || undefined);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (!loginUsuario.trim() || !loginPassword.trim()) {
      setLoginError('Todos los campos son requeridos');
      return;
    }

    setLoginLoading(true);
    try {
      const res = await login(loginUsuario, loginPassword);
      localStorage.setItem('token', res.token);
      localStorage.setItem('usuario', JSON.stringify(res.usuario));
      setUsuario(res.usuario);
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : 'Error al iniciar sesión');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    setSolicitudes([]);
    setUsuario(null);
  };

  const verDetalle = (s: CertificateResponse) => {
    setDetalle(s);
  };

  const cerrarDetalle = () => {
    setDetalle(null);
  };

  const descargarPDF = async (id: string) => {
    try {
      await descargarConstanciaPDF(id);
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Error al descargar la constancia');
    }
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('es-MX', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (!usuario) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-2xl">U</span>
            </div>
            <h1 className="text-lg font-bold text-primary-500 leading-tight">
              Universidad Tecnológica Metropolitana
            </h1>
            <p className="text-sm text-primary-500">De Aguascalientes</p>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-sm font-semibold text-gray-700">
                Portal Administrativo - Constancias
              </p>
            </div>
          </div>

          <form
            onSubmit={handleLogin}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-4"
          >
            {loginError && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg px-4 py-3">
                {loginError}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Usuario
              </label>
              <input
                type="text"
                value={loginUsuario}
                onChange={(e) => setLoginUsuario(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Ingresa tu usuario"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Contraseña
              </label>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="Ingresa tu contraseña"
              />
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full bg-primary-500 hover:bg-primary-600 text-white font-medium py-2.5 rounded-lg transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loginLoading ? 'Ingresando...' : '\u2192 Ingresar'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs text-gray-500">Universidad Tecnológica Metropolitana De Aguascalientes</p>
            <h1 className="text-lg font-bold text-primary-500">
              Panel de Administración
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">
              <span className="text-gray-400">Usuario:</span>{' '}
              <span className="font-medium">{usuario?.nombre || '---'}</span>
            </span>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white text-xs font-medium px-4 py-2 rounded-lg transition-colors"
            >
              Salir
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <h2 className="text-lg font-bold text-gray-800">
            Historial de constancias
          </h2>
          <form onSubmit={handleSearch} className="flex gap-2 w-full sm:w-auto">
            <input
              type="text"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar por nombre o matricula..."
              className="flex-1 sm:w-64 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <button
              type="submit"
              className="bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              Buscar
            </button>
            <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary-500">
              <option value="">Todos</option>
            </select>
          </form>
        </div>

        {loading ? (
          <div className="text-center py-12 text-gray-500 text-sm">
            Cargando solicitudes...
          </div>
        ) : solicitudes.length === 0 ? (
          <div className="text-center py-12 text-gray-500 text-sm">
            No se encontraron solicitudes.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">
                    Referencia
                  </th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">
                    Estudiante
                  </th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600">
                    Matricula
                  </th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600 hidden md:table-cell">
                    Carrera
                  </th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-600 hidden lg:table-cell">
                    Fecha
                  </th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-600">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody>
                {solicitudes.map((s) => (
                  <tr
                    key={s._id}
                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                  >
                    <td className="py-3 px-4 font-medium text-accent-600">
                      {s.referencia}
                    </td>
                    <td className="py-3 px-4">
                      {s.nombre} {s.apellido}
                    </td>
                    <td className="py-3 px-4 font-mono text-xs">
                      {s.cedula}
                    </td>
                    <td className="py-3 px-4 hidden md:table-cell">
                      {s.carrera}
                    </td>
                    <td className="py-3 px-4 hidden lg:table-cell text-gray-500 text-xs">
                      {formatDate(s.fechaCreacion)}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <button
                        onClick={() => descargarPDF(s._id)}
                        className="text-accent-500 hover:text-accent-700 transition-colors mr-3"
                        title="Descargar constancia en PDF"
                      >
                        <svg
                          className="w-5 h-5 inline-block"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                          />
                        </svg>
                      </button>
                      <button
                        onClick={() => verDetalle(s)}
                        className="text-primary-500 hover:text-primary-700 transition-colors"
                        title="Ver detalle"
                      >
                        <svg
                          className="w-5 h-5 inline-block"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                          />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {detalle && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-xl shadow-xl max-w-lg w-full p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-primary-500">
                Detalle de Solicitud
              </h3>
              <button
                onClick={cerrarDetalle}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Referencia</span>
                <span className="font-bold text-accent-600">{detalle.referencia}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Estudiante</span>
                <span className="font-medium">{detalle.nombre} {detalle.apellido}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Correo</span>
                <span className="font-medium">{detalle.email}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Matricula</span>
                <span className="font-mono font-medium">{detalle.cedula}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Carrera</span>
                <span className="font-medium text-right max-w-[60%]">{detalle.carrera}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Cuatrimestre</span>
                <span className="font-medium">{detalle.cuatrimestre}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Motivo</span>
                <span className="font-medium text-right max-w-[60%]">{detalle.motivo}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-500">Total pagado</span>
                <span className="font-medium">Bs. {detalle.totalPagado.toFixed(2)}</span>
              </div>
              <div className="flex justify-between pb-2">
                <span className="text-gray-500">Fecha</span>
                <span className="font-medium">{formatDate(detalle.fechaCreacion)}</span>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={cerrarDetalle}
                className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2.5 rounded-lg transition-colors text-sm"
              >
                Cerrar
              </button>
              <button
                onClick={() => descargarPDF(detalle._id)}
                className="flex-1 bg-primary-500 hover:bg-primary-600 text-white font-medium py-2.5 rounded-lg transition-colors text-sm"
              >
                Descargar PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
