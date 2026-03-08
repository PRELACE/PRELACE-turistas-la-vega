import { Router } from 'express';
import * as turistaController from '../controllers/turistaController';

const router = Router();

// Rutas CRUD: GET /, GET /:id, POST /, PUT /:id, DELETE /:id
router.get('/', turistaController.getAllTuristas);
router.get('/:id', turistaController.getTuristaById);
router.post('/', turistaController.createTurista);
router.put('/:id', turistaController.updateTurista);
router.delete('/:id', turistaController.deleteTurista);

export default router;
