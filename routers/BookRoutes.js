import *  as BookController from '../controllers/BookController.js';
import express from "express";

const BookRoutes = express.Router();

BookRoutes.get('/all', BookController.fetchBooks);
BookRoutes.post('/new', BookController.createBook);
BookRoutes.put('/edit/:id', BookController.editBook);
BookRoutes.delete('/delete/:id', BookController.deleteBook);


export default BookRoutes;
