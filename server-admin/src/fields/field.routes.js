import { Router } from 'express';
import {
  getFields,
  getFieldById,
  createField,
  updateField,
  changeFieldStatus,
} from './field.controller.js';
import {
  validateCreateField,
  validateUpdateFieldRequest,
  validateFieldStatusChange,
  validateGetFieldById,
} from '../../middlewares/field-validators.js';
import { uploadFieldImage } from '../../middlewares/file-uploader.js';
import { cleanupUploadedFileOnFinish } from '../../middlewares/delete-file-on-error.js';
import { requireRole } from '../../middlewares/validate-role.js';
import { authOrInternal } from '../../middlewares/validate-internal-token.js';

const router = Router();

// Rutas GET - Consumibles tanto por el frontend como por otros microservicios
router.get('/', authOrInternal, getFields);
router.get('/:id', authOrInternal, validateGetFieldById, getFieldById);

// Rutas POST - Solo para administradores
router.post(
  '/',
  authOrInternal,               // 1. Identificamos al usuario (¡ESTE FALTABA!)
  requireRole('ADMIN_ROLE'),    // 2. Verificamos si es ADMIN
  uploadFieldImage.single('photo'), // 3. Procesamos el Form-Data (llena el req.body)
  validateCreateField,          // 4. Validamos que los datos del body sean correctos
  cleanupUploadedFileOnFinish,  // 5. Manejador de limpieza
  createField                   // 6. Controlador final
);

// Rutas PUT - Solo para administradores
router.put(
  '/:id',
  uploadFieldImage.single('photo'),
  cleanupUploadedFileOnFinish,
  validateUpdateFieldRequest,
  requireRole('ADMIN_ROLE'), // Validar rol antes de procesar archivos
  updateField
);

router.put(
  '/:id/activate',
  validateFieldStatusChange,
  requireRole('ADMIN_ROLE'),
  changeFieldStatus
);

router.put(
  '/:id/deactivate',
  validateFieldStatusChange,
  requireRole('ADMIN_ROLE'),
  changeFieldStatus
);

export default router;
