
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
function getUniqueBook(req, res) {
    try {
        const { id } = req.params;

        // check if ID parameters was sent
        if (!id) {
            return res.status(400).send("The 'id' parameter is required.");
        }

        // another check, this time checking if ID is a valid number
        if (isNaN(Number(id))) {
            return res.status(400).send("The 'id' parameter must be a valid number.");
        }

        const bookData = getBookById(id);

        if (!bookData) {
            return res.status(404).send("Book not found.");
        }

        res.send(bookData);

    } catch (error) {
        res.status(500).send("Oops... Something went wrong on the server!");
    }
}


// insert a book
function postBooks(req, res) {
    try {
        const data = req.body;

        // Check if body exists
        if (!data || Object.keys(data).length === 0) {
            return res.status(400).send("Request body is required.");
        }

        // Check required fields
        if (!data.id) {
            return res.status(400).send("Field 'id' is required.");
        }
        if (!data.nome) {
            return res.status(400).send("Field 'name' is required.");
        }

        const result = insertBook(data);

        if (result.success) {
            return res.status(201).send("Book successfully created.");
        } else {
            return res.status(400).send(`Error while creating book: ${result.error}`);
        }

    } catch (error) {
        return res.status(500).send("Oops... Something went wrong on the server!");
    }
}


function patchBooks(req, res) {
    try {
        const { id } = req.params;
        const body = req.body;

        // Validate id
        if (!id) {
            return res.status(400).send("The 'id' parameter is required.");
        }
        if (isNaN(Number(id))) {
            return res.status(400).send("The 'id' parameter must be a valid number.");
        }

        // Validate body
        if (!body || Object.keys(body).length === 0) {
            return res.status(400).send("Request body is required for updating.");
        }

        const result = editBook(body, Number(id));

        if (result.success) {
            return res.status(200).send("Book successfully updated.");
        } else {
            return res.status(400).send(`Error while updating book: ${result.error}`);
        }

    } catch (error) {
        res.status(500).send("Oops... Something went wrong on the server!");
    }
}


function deleteBooks(req, res) {
    try {
        const { id } = req.params;

        // check if ID parameters was sent
        if (!id) {
            return res.status(400).send("The 'id' parameter is required.");
        }

        // another check, this time checking if ID is a valid number
        if (isNaN(Number(id))) {
            return res.status(400).send("The 'id' parameter must be a valid number.");
        }
        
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
