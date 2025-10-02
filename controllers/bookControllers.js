
const { getBooks, getBookById, insertBook, deleteBookById, editBook } = require("../services/bookQuerys")

// query all books
function getAllBooks(req, res){
    try {
        const jsonData = getBooks()
        res.send(jsonData)
    } catch (error) {
        res.status(500)
        res.send('Opss.. Something went wrong server-side!')
    }
}

// query specific book
function getUniqueBook(req, res){
    try {
        const book_id = req.params.id
        const bookData = getBookById(book_id)
        res.send(bookData)
    } catch (error) {
        res.status(500)
        res.send('Opss.. Something went wrong server-side!')
    }
}


// insert a book
function postBooks(req, res) {
    try {
        const data = req.body;
        const result = insertBook(data);

        if (result.success) {
            return res.status(201).send("Book successfully created.");
        } else {
            return res.status(400).send(`Error while creating book: ${result.error}`);
        }

    } catch (error) {
        return res.status(500).send("Opss.. Something went wrong server-side!");
    }
}


function patchBooks(req, res) {
    try {
        const id = req.params.id
        const body = req.body

        const result = editBook(body, id)

        if (result.success) {
            return res.status(201).send("Book successfully created.");
        } else {
            return res.status(400).send(`Error while creating book: ${result.error}`);
        }

    } catch (error) {
        res.status(500)
        res.send('Opss.. Something went wrong server-side!')
    }
}


function deleteBooks(req, res) {
    try {
        const book_id = req.params.id

        const result = deleteBookById(book_id)

        if (result.success) {
            return res.status(200).send("Book successfully deleted.");
        } else {
            return res.status(400).send(`Error while deleting: ${result.error}`);
        }

    } catch (error) {
        res.status(500)
        res.send('Opss.. Something went wrong server-side!')
    }
}


module.exports = {
    getAllBooks,
    getUniqueBook,
    postBooks,
    patchBooks,
    deleteBooks
}
