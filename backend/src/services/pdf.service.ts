import fs from 'fs';
import path from 'path';
import PDFDocument from 'pdfkit';
import type { ICertificateRequest } from '../models/CertificateRequest';

const LOGO_PATH = path.join(__dirname, '..', 'assets', 'utma.png');
const LOGO_ANCHO = 180;

const formatearFecha = (fecha: Date): string => {
  const d = new Date(fecha);
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
};

export const generarConstanciaPDF = (solicitud: ICertificateRequest): Promise<Buffer> => {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'LETTER', margin: 60 });

    const chunks: Buffer[] = [];
    doc.on('data', (chunk) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    const ancho = doc.page.width - 120;

    doc.lineWidth(2).rect(50, 40, ancho + 20, doc.page.height - 80).stroke();

    try {
      const logo = fs.readFileSync(LOGO_PATH);
      doc.image(logo, (doc.page.width - LOGO_ANCHO) / 2, 60, {
        width: LOGO_ANCHO,
      });
      doc.y = 132;
    } catch {
      doc.y = 60;
    }

    doc.moveDown(0.5);
    doc.font('Helvetica-Bold').fontSize(18).fillColor('#1a3d6d').text('UNIVERSIDAD TECNOLÓGICA METROPOLITANA', { align: 'center' });
    doc.moveDown(0.2);
    doc.font('Helvetica').fontSize(13).fillColor('#1a3d6d').text('De Aguascalientes', { align: 'center' });

    doc.moveDown(0.8);
    doc.font('Helvetica-Bold').fontSize(14).fillColor('#000000').text('CONSTANCIA DE ESTUDIO', { align: 'center', underline: true });

    doc.moveDown(1);
    doc.font('Helvetica-Bold').fontSize(11).fillColor('#333333').text(`Referencia: ${solicitud.referencia}`, { align: 'right' });

    doc.moveDown(1.2);
    doc.font('Helvetica').fontSize(11).fillColor('#333333').text(
      'La Universidad Tecnológica Metropolitana de Aguascalientes hace constar que el(la) estudiante:',
      { align: 'justify' }
    );

    doc.moveDown(0.8);
    doc.font('Helvetica-Bold').fontSize(14).fillColor('#000000').text(
      `${solicitud.nombre} ${solicitud.apellido}`,
      { align: 'center' }
    );

    doc.moveDown(0.8);
    doc.font('Helvetica').fontSize(11).fillColor('#333333').text(
      `con matrícula ${solicitud.cedula}, es alumno(a) de esta institución y se encuentra inscrito(a) en la carrera de:`,
      { align: 'justify' }
    );

    doc.moveDown(0.8);
    doc.font('Helvetica-Bold').fontSize(13).fillColor('#000000').text(
      solicitud.carrera,
      { align: 'center' }
    );

    doc.moveDown(0.8);
    doc.font('Helvetica').fontSize(11).fillColor('#333333').text(
      'cursando el cuatrimestre:',
      { align: 'justify' }
    );

    doc.moveDown(0.8);
    doc.font('Helvetica-Bold').fontSize(13).fillColor('#000000').text(
      solicitud.cuatrimestre,
      { align: 'center' }
    );

    doc.moveDown(1.5);
    doc.font('Helvetica').fontSize(11).fillColor('#333333').text(
      `La presente constancia se expide a solicitud del interesado el día ${formatearFecha(solicitud.fechaCreacion)} en la ciudad de Aguascalientes, Aguascalientes.`,
      { align: 'justify' }
    );

    doc.moveDown(2.5);
    doc.moveTo(ancho / 2 + 30, doc.y)
      .lineTo(ancho / 2 + ancho / 2 + 30, doc.y)
      .lineWidth(1)
      .stroke();

    doc.moveDown(0.2);
    doc.font('Helvetica-Bold').fontSize(10).fillColor('#333333').text('Dirección de Servicios Escolares', { align: 'center' });
    doc.moveDown(0.2);
    doc.font('Helvetica').fontSize(9).fillColor('#666666').text('Válido con firma y sello oficial de la institución', { align: 'center' });

    doc.end();
  });
};
