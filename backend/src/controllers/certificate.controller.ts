import { Request, Response } from 'express';
import CertificateRequest from '../models/CertificateRequest';
import { generarConstanciaPDF } from '../services/pdf.service';

const generarReferencia = (): string => {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `REF-${num}`;
};

export const crearSolicitud = async (req: Request, res: Response): Promise<void> => {
  try {
    const { nombre, apellido, email, cedula, carrera, cuatrimestre, motivo } = req.body;

    if (!/^utm\d{8}$/i.test(cedula)) {
      res.status(400).json({
        mensaje: 'La matricula debe iniciar con "utm" seguido de exactamente 8 números (ej: utm12345678)',
      });
      return;
    }

    let referencia = generarReferencia();
    let existe = await CertificateRequest.findOne({ referencia });
    while (existe) {
      referencia = generarReferencia();
      existe = await CertificateRequest.findOne({ referencia });
    }

    const solicitud = new CertificateRequest({
      referencia,
      nombre,
      apellido,
      email,
      cedula: cedula.toLowerCase(),
      carrera,
      cuatrimestre,
      motivo,
      totalPagado: 29.0,
    });

    await solicitud.save();

    res.status(201).json({
      mensaje: 'Solicitud creada exitosamente',
      data: solicitud,
    });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear la solicitud', error });
  }
};

export const obtenerSolicitudes = async (req: Request, res: Response): Promise<void> => {
  try {
    const { busqueda } = req.query;
    const filtro: Record<string, unknown> = {};

    if (busqueda && typeof busqueda === 'string') {
      filtro.$or = [
        { nombre: { $regex: busqueda, $options: 'i' } },
        { apellido: { $regex: busqueda, $options: 'i' } },
        { cedula: { $regex: busqueda, $options: 'i' } },
        { referencia: { $regex: busqueda, $options: 'i' } },
      ];
    }

    const solicitudes = await CertificateRequest.find(filtro).sort({ fechaCreacion: -1 });
    res.json({ data: solicitudes });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener las solicitudes', error });
  }
};

export const obtenerSolicitudPorId = async (req: Request, res: Response): Promise<void> => {
  try {
    const solicitud = await CertificateRequest.findById(req.params.id);
    if (!solicitud) {
      res.status(404).json({ mensaje: 'Solicitud no encontrada' });
      return;
    }
    res.json({ data: solicitud });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener la solicitud', error });
  }
};

export const descargarConstancia = async (req: Request, res: Response): Promise<void> => {
  try {
    const solicitud = await CertificateRequest.findById(req.params.id);
    if (!solicitud) {
      res.status(404).json({ mensaje: 'Solicitud no encontrada' });
      return;
    }

    const pdf = await generarConstanciaPDF(solicitud);
    const nombreArchivo = `constancia-${solicitud.referencia}.pdf`;

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${nombreArchivo}"`);
    res.send(pdf);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al generar la constancia', error });
  }
};
