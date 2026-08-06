import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { crearSolicitud, type CertificateResponse } from '../services/api';

const CARRERAS = [
  'Desarrollo de Software',
  'Inteligencia Artificial',
  'Comercio Exterior y Logística Internacional',
  'Mecatrónica en Robótica',
  'Nanotecnología',
  'Mecatrónica en Autmatización',
  'Ingenirería Industrial',
  'Contaduría',
  'Arquitectura',
  'Ingeniería Química',
  'Ingeniería Civil',
  'Enfermería Bilingüe'
];

const CUATRIMESTRES = Array.from({ length: 11 }, (_, i) => `${i + 1}° Cuatrimestre`);

interface StudentData {
  nombre: string;
  apellido: string;
  email: string;
  cedula: string;
  carrera: string;
  cuatrimestre: string;
  motivo: string;
}

const initialData: StudentData = {
  nombre: '',
  apellido: '',
  email: '',
  cedula: '',
  carrera: '',
  cuatrimestre: '',
  motivo: '',
};

export default function StudentFlow() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [step, setStepInternal] = useState<number>(1);
  const [data, setData] = useState<StudentData>(initialData);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CertificateResponse | null>(null);

  const stepFromUrl = searchParams.get('step');

  useEffect(() => {
    if (stepFromUrl) {
      const s = parseInt(stepFromUrl);
      if (s >= 1 && s <= 3) {
        setStepInternal(s);
      }
    }
  }, [stepFromUrl]);

  const updateStep = useCallback(
    (newStep: number) => {
      setStepInternal(newStep);
      setSearchParams({ step: String(newStep) });
    },
    [setSearchParams]
  );

  const setField = (field: keyof StudentData, value: string) => {
    setData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const validateStep1 = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!data.nombre.trim()) newErrors.nombre = 'El nombre es requerido';
    if (!data.apellido.trim()) newErrors.apellido = 'El apellido es requerido';
    if (!data.email.trim()) {
      newErrors.email = 'El correo electrónico es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      newErrors.email = 'Correo electrónico inválido';
    }
    if (!data.cedula.trim()) {
      newErrors.cedula = 'La matrícula es requerida';
    } else if (!/^utm\d{8}$/i.test(data.cedula.trim())) {
      newErrors.cedula =
        'La matricula debe iniciar con "utm" seguido de exactamente 8 números (ej: utm12345678)';
    }
    if (!data.carrera) newErrors.carrera = 'Selecciona una carrera';
    if (!data.cuatrimestre) newErrors.cuatrimestre = 'Selecciona un cuatrimestre';
    if (!data.motivo.trim()) newErrors.motivo = 'El motivo es requerido';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleContinue = () => {
    if (validateStep1()) {
      updateStep(2);
    }
  };

  const handlePay = async () => {
    setLoading(true);
    try {
      const res = await crearSolicitud(data);
      setResult(res.data);
      updateStep(3);
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Error al procesar la solicitud');
    } finally {
      setLoading(false);
    }
  };

  const handleNewRequest = () => {
    setData(initialData);
    setErrors({});
    setResult(null);
    updateStep(1);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {step === 1 && (
        <>
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-primary-500">
              Solicitud de Constancia de Estudio
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Completa tus datos para solicitar tu constancia
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nombre *
                </label>
                <input
                  type="text"
                  value={data.nombre}
                  onChange={(e) => setField('nombre', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                    errors.nombre ? 'border-red-400' : 'border-gray-300'
                  }`}
                  placeholder="María"
                />
                {errors.nombre && (
                  <p className="text-red-500 text-xs mt-1">{errors.nombre}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Apellido *
                </label>
                <input
                  type="text"
                  value={data.apellido}
                  onChange={(e) => setField('apellido', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                    errors.apellido ? 'border-red-400' : 'border-gray-300'
                  }`}
                  placeholder="González"
                />
                {errors.apellido && (
                  <p className="text-red-500 text-xs mt-1">{errors.apellido}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Correo electrónico *
              </label>
              <input
                type="email"
                value={data.email}
                onChange={(e) => setField('email', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                  errors.email ? 'border-red-400' : 'border-gray-300'
                }`}
                placeholder="utm23090754@utma.edu.mx"
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Matrícula *
              </label>
              <input
                type="text"
                value={data.cedula}
                onChange={(e) => setField('cedula', e.target.value)}
                className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 ${
                  errors.cedula ? 'border-red-400' : 'border-gray-300'
                }`}
                placeholder="utm12345678"
              />
              {errors.cedula ? (
                <p className="text-red-500 text-xs mt-1">{errors.cedula}</p>
              ) : (
                <p className="text-gray-400 text-xs mt-1">
                  Debe iniciar con "utm" seguido de 8 números (ej: utm12345678)
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Carrera *
                </label>
                <select
                  value={data.carrera}
                  onChange={(e) => setField('carrera', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white ${
                    errors.carrera ? 'border-red-400' : 'border-gray-300'
                  }`}
                >
                  <option value="">Seleccionar carrera</option>
                  {CARRERAS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                {errors.carrera && (
                  <p className="text-red-500 text-xs mt-1">{errors.carrera}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Cuatrimestre actual *
                </label>
                <select
                  value={data.cuatrimestre}
                  onChange={(e) => setField('cuatrimestre', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white ${
                    errors.cuatrimestre ? 'border-red-400' : 'border-gray-300'
                  }`}
                >
                  <option value="">Seleccionar cuatrimestre</option>
                  {CUATRIMESTRES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                {errors.cuatrimestre && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.cuatrimestre}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Motivo de la solicitud *
              </label>
              <textarea
                value={data.motivo}
                onChange={(e) => setField('motivo', e.target.value)}
                rows={3}
                className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none ${
                  errors.motivo ? 'border-red-400' : 'border-gray-300'
                }`}
                placeholder="Solicitud para trámites bancarios, becas, etc."
              />
              {errors.motivo && (
                <p className="text-red-500 text-xs mt-1">{errors.motivo}</p>
              )}
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={handleContinue}
                className="bg-primary-500 hover:bg-primary-600 text-white font-medium px-6 py-2.5 rounded-lg transition-colors text-sm"
              >
                Continuar al pago &gt;
              </button>
            </div>
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-primary-500">Resumen y Pago</h1>
            <p className="text-gray-500 text-sm mt-1">
              Revisa tus datos y completa el pago
            </p>
          </div>

          <div className="space-y-5">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="font-semibold text-gray-800 mb-4">Resumen de la solicitud</h2>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">Estudiante:</span>
                  <p className="font-medium">{data.nombre} {data.apellido}</p>
                </div>
                <div>
                  <span className="text-gray-500">Matricula:</span>
                  <p className="font-medium">{data.cedula.toLowerCase()}</p>
                </div>
                <div>
                  <span className="text-gray-500">Carrera:</span>
                  <p className="font-medium">{data.carrera}</p>
                </div>
                <div>
                  <span className="text-gray-500">Cuatrimestre:</span>
                  <p className="font-medium">{data.cuatrimestre}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="font-semibold text-gray-800 mb-4">Desglose de Costos</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Constancia de Estudio</span>
                  <span>92.00 MXN</span>
                </div>
                <hr className="my-2" />
                <div className="flex justify-between font-bold text-base">
                  <span>Total a pagar</span>
                  <span className="text-primary-500">92.00 MXN</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="font-semibold text-gray-800 mb-4">Método de Pago</h2>
              <div className="space-y-4">
                <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-4 h-4 rounded-full bg-primary-500 border-4 border-primary-200" />
                    <span className="text-sm font-medium">Tarjeta débito/crédito</span>
                  </div>
                  <div className="space-y-3 ml-6">
                    <input
                      type="text"
                      placeholder="Número de tarjeta"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                      maxLength={16}
                    />
                    <input
                      type="text"
                      placeholder="Nombre en la tarjeta"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="MM/AA"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                        maxLength={5}
                      />
                      <input
                        type="text"
                        placeholder="CVV"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                        maxLength={4}
                      />
                    </div>
                  </div>
                </div>

                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full border-2 border-gray-300" />
                    <span className="text-sm font-medium text-gray-400">
                      Transferencia bancaria
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-between pt-2">
              <button
                onClick={() => updateStep(1)}
                className="px-6 py-2.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                &lt; Volver
              </button>
              <button
                onClick={handlePay}
                disabled={loading}
                className="bg-accent-500 hover:bg-accent-600 text-white font-medium px-6 py-2.5 rounded-lg transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Procesando...' : 'Pagar Bs. 29.00'}
              </button>
            </div>
          </div>
        </>
      )}

      {step === 3 && result && (
        <>
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-primary-500">
              ¡Solicitud procesada!
            </h1>
            <p className="text-gray-600 text-sm mt-2 max-w-lg mx-auto">
              Tu pago fue confirmado exitosamente. La constancia de estudio será
              enviada al correo electrónico que proporcionaste.
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-5">
            <div className="text-center mb-4">
              <p className="text-sm text-gray-500">Correo de destino</p>
              <p className="font-semibold text-primary-500">{result.email}</p>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-700 text-center">
              Tiempo de entrega: Recibirás tu constancia dentro de las próximas
              24 horas hábiles en tu correo registrado.
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-800 mb-4">
              Detalles del registro
            </h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-500">Referencia:</span>
                <p className="font-bold text-accent-600 text-base">
                  {result.referencia}
                </p>
              </div>
              <div>
                <span className="text-gray-500">Estudiante:</span>
                <p className="font-medium">
                  {result.nombre} {result.apellido}
                </p>
              </div>
              <div>
                <span className="text-gray-500">Matricula:</span>
                <p className="font-medium">{result.cedula}</p>
              </div>
              <div>
                <span className="text-gray-500">Carrera:</span>
                <p className="font-medium">{result.carrera}</p>
              </div>
              <div>
                <span className="text-gray-500">Cuatrimestre:</span>
                <p className="font-medium">{result.cuatrimestre}</p>
              </div>
              <div>
                <span className="text-gray-500">Total pagado:</span>
                <p className="font-medium">Bs. {result.totalPagado.toFixed(2)}</p>
              </div>
            </div>
          </div>

          <div className="text-center mt-8">
            <button
              onClick={handleNewRequest}
              className="bg-primary-500 hover:bg-primary-600 text-white font-medium px-8 py-3 rounded-lg transition-colors"
            >
              Realizar nueva solicitud
            </button>
          </div>
        </>
      )}
    </div>
  );
}
