import mongoose, { Schema, Document } from 'mongoose';

export interface ICertificateRequest extends Document {
  referencia: string;
  nombre: string;
  apellido: string;
  email: string;
  cedula: string;
  carrera: string;
  cuatrimestre: string;
  motivo: string;
  totalPagado: number;
  fechaCreacion: Date;
}

const certificateRequestSchema = new Schema<ICertificateRequest>({
  referencia: {
    type: String,
    required: true,
    unique: true,
  },
  nombre: {
    type: String,
    required: true,
    trim: true,
  },
  apellido: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
  },
  cedula: {
    type: String,
    required: true,
    trim: true,
    validate: {
      validator: (v: string) => /^utm\d{8}$/i.test(v),
      message: 'La matricula debe iniciar con "utm" seguido de exactamente 8 números',
    },
  },
  carrera: {
    type: String,
    required: true,
    trim: true,
  },
  cuatrimestre: {
    type: String,
    required: true,
    trim: true,
  },
  motivo: {
    type: String,
    required: true,
    trim: true,
  },
  totalPagado: {
    type: Number,
    required: true,
  },
  fechaCreacion: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model<ICertificateRequest>('CertificateRequest', certificateRequestSchema);
