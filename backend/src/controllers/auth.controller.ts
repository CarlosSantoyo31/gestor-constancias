import { Request, Response } from 'express';
import jwt, { type SignOptions } from 'jsonwebtoken';
import User from '../models/User';

const JWT_SECRET = process.env.JWT_SECRET || 'utm-constancias-secret-key';
const JWT_EXPIRES = (process.env.JWT_EXPIRES || '8h') as SignOptions['expiresIn'];

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { usuario, password } = req.body;

    if (!usuario || !password) {
      res.status(400).json({ mensaje: 'Usuario y contraseña son requeridos' });
      return;
    }

    const user = await User.findOne({ usuario });
    if (!user) {
      res.status(401).json({ mensaje: 'Credenciales inválidas' });
      return;
    }

    const esValido = await user.compararPassword(password);
    if (!esValido) {
      res.status(401).json({ mensaje: 'Credenciales inválidas' });
      return;
    }

    const token = jwt.sign(
      { id: user._id, usuario: user.usuario },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES }
    );

    res.json({
      token,
      usuario: {
        id: user._id,
        usuario: user.usuario,
        nombre: user.nombre,
      },
    });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error en el inicio de sesión', error });
  }
};

export const seedAdmin = async (): Promise<void> => {
  try {
    const existe = await User.findOne({ usuario: 'admin' });
    if (!existe) {
      const admin = new User({
        usuario: 'admin',
        password: 'admin123',
        nombre: 'Admin Principal',
      });
      await admin.save();
      console.log('Usuario administrador creado por defecto: admin / admin123');
    }
  } catch (error) {
    console.error('Error al crear usuario administrador:', error);
  }
};
