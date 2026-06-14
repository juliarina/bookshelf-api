import bookshelf from './bookshelf.js';
import { nanoid } from 'nanoid';

export const addBook = (req, res) => {
  const { name = '', year, author, summary, publisher, pageCount, readPage, reading } = req.body;

  if (name === '') {
    return res.status(400).json({
      status: 'fail',
      message: 'Gagal menambahkan buku. Mohon isi nama buku'
    });
  }

  if (readPage > pageCount) {
    return res.status(400).json({
      status: 'fail',
      message: 'Gagal menambahkan buku. readPage tidak boleh lebih besar dari pageCount'
    });
  }

  const id = nanoid(16);
  const finished = pageCount === readPage;
  const insertedAt = new Date().toISOString();
  const updatedAt = insertedAt;

  const newBook = { id, name, year, author, summary, publisher, pageCount, readPage, finished, reading, insertedAt, updatedAt,  };
  bookshelf.push(newBook);

  const isSuccess = bookshelf.filter((book) => book.id === id).length > 0;

  if (isSuccess) {
    return res.status(201).json({
      status: 'success',
      message: 'Buku berhasil ditambahkan',
      data: {
        bookId: id
      }
    });
  }
};

export const getAllBooks = (req, res) => {
  const { name, reading, finished } = req.query;

  if (name !== undefined) {
    return res.status(200).json({
      status: 'success',
      data: {
        books: bookshelf.filter((book) => book.name.toLowerCase().includes(name.toLowerCase())).map((book) => ({ id: book.id, name: book.name, publisher: book.publisher }))
      }
    });
  }

  if (reading !== undefined) {
    return res.status(200).json({
      status: 'success',
      data: {
        books: bookshelf.filter((book) => book.reading == reading).map((book) => ({ id: book.id, name: book.name, publisher: book.publisher }))
      }
    });
  }

  if (finished !== undefined) {
    return res.status(200).json({
      status: 'success',
      data: {
        books: bookshelf.filter((book) => book.finished == finished).map((book) => ({ id: book.id, name: book.name, publisher: book.publisher }))
      }
    });
  }

  return res.status(200).json({
    status: 'success',
    data: {
      books: bookshelf.map((book) => ({ id: book.id, name: book.name, publisher: book.publisher }))
    }
  });
};

export const getBookById = (req, res) => {
  const { id } = req.params;
  const book = bookshelf.find((book) => book.id === id);

  if (book) {
    return res.status(200).json({
      status: 'success',
      data: { book }
    });
  }

  return res.status(404).json({
    status: 'fail',
    message: 'Buku tidak ditemukan'
  });
};

export const editBookById = (req, res) => {
  const { id } = req.params;
  const { name = '', year, author, summary, publisher, pageCount, readPage, reading } = req.body;

  if (name === '') {
    return res.status(400).json({
      status: 'fail',
      message: 'Gagal memperbarui buku. Mohon isi nama buku'
    });
  }

  if (readPage > pageCount) {
    return res.status(400).json({
      status: 'fail',
      message: 'Gagal memperbarui buku. readPage tidak boleh lebih besar dari pageCount'
    });
  }

  const index = bookshelf.findIndex((book) => book.id === id);

  if (index !== -1) {
    const updatedAt = new Date().toISOString();
    bookshelf[index] = { ...bookshelf[index], name, year, author, summary, publisher, pageCount, readPage, reading, updatedAt };
    return res.status(200).json({
      status: 'success',
      message: 'Buku berhasil diperbarui'
    });
  }

  return res.status(404).json({
    status: 'fail',
    message: 'Gagal memperbarui buku. Id tidak ditemukan'
  });
};

export const deleteBookById = (req, res) => {
  const { id } = req.params;
  const index = bookshelf.findIndex((book) => book.id === id);

  if (index !== -1) {
    bookshelf.splice(index, 1);
    return res.status(200).json({
      status: 'success',
      message: 'Buku berhasil dihapus'
    });
  }

  return res.status(404).json({
    status: 'fail',
    message: 'Buku gagal dihapus. Id tidak ditemukan'
  });
};