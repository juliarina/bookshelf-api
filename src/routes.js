import { Router } from 'express';
import { addBook, deleteBookById, editBookById, getAllBooks, getBookById } from './controller.js';

const router = Router();

router.post('/books', addBook);
router.get('/books', getAllBooks);
router.get('/books/:id', getBookById);
router.put('/books/:id', editBookById);
router.delete('/books/:id', deleteBookById);

export default router;