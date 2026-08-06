import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'utm-constancias-secret-key';

export interface AuthRequest extends Request {
  usuario?: { id: string; usuario: string };
}

export const verificarToken = (req: AuthRequest, res: Response, next: NextFunction): void => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith('Bearer ')) {
    res.status(401).json({ mensaje: 'Acceso denegado. Token no proporcionado.' });
    return;
  }

  const token = header.split(' ')[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { id: string; usuario: string };
    req.usuario = decoded;
    next();
  } catch {
    res.status(401).json({ mensaje: 'Token inválido o expirado.' });
  }
};
