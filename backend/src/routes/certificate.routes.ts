import { Router } from 'express';
import {
  crearSolicitud,
  obtenerSolicitudes,
  obtenerSolicitudPorId,
} from '../controllers/certificate.controller';
import { verificarToken } from '../middleware/auth.middleware';
import { login } from '../controllers/auth.controller';

const router = Router();

router.post('/certificates', crearSolicitud);
router.get('/certificates', verificarToken, obtenerSolicitudes);
router.get('/certificates/:id', verificarToken, obtenerSolicitudPorId);
router.post('/auth/login', login);

export default router;
