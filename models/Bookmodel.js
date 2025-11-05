import pool from './db.js';

export const getBooks = async () => {
    const [rows] = await pool.query('SELECT * FROM tbl_books');
    return rows;

};

export const insertBook = async (name, genre, status) => {
    const [result] = await pool.query(
        'INSERT INTO tbl_books (name, genre, status) VALUES (?, ?, ?)',
        [name, genre, status]
    );
    return result.insertId;
};


export const updateBook = async (id, name, genre, status) => {
    const [result] = await pool.query(
        'UPDATE tbl_books SET name = ?, genre = ?, status = ? WHERE id = ?',
        [name, genre, status, id]
    );
    return result.affectedRows;
};

export const deleteBook = async (id) => {
    const [result] = await pool.query(
        'DELETE FROM tbl_books WHERE id = ?',
        [id]
    );
    return result.affectedRows;

};

