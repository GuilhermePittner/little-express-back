
const fs = require("fs")


function getBooks() {
    return JSON.parse(fs.readFileSync("books.json"))
}

function getBookById(id) {

    // getting all books from books.json
    const allBooks = JSON.parse(fs.readFileSync("books.json"))

    // filtering data in order to return desired book only
    const dataBook = allBooks.filter(book => book.id === id)

    return dataBook
}

function insertBook(data) {
    try {
        const jsonData = JSON.parse(fs.readFileSync("books.json"));

        fs.writeFileSync("books.json", JSON.stringify([...jsonData, data]));
        return { success: true };

    } catch (error) {
        return { success: false, error: error.message };
    }
}

function deleteBookById(id) {
    try {
        // getting all books from books.json
        const allBooks = JSON.parse(fs.readFileSync("books.json"))

        // filtering data in order to keep all books EXCEPCT the desired one.
        const newJson = allBooks.filter(book => book.id !== id)

        // saving new json data
        fs.writeFileSync("books.json", JSON.stringify(newJson));
        return { success: true };

    } catch (error) {
       return { success: false, error: error.message }; 
    }
}

function editBook(data, id){
    try {
        // filtering data in our .json file
        let jsonData = JSON.parse(fs.readFileSync("books.json"));
        const modifiedIndex = jsonData.findIndex(book => book.id === id)

        // updating new content
        const newContent = { ...jsonData[modifiedIndex], ...data }
        jsonData[modifiedIndex] = newContent

        fs.writeFileSync("books.json", JSON.stringify(jsonData))
        return { success: true };

    } catch (error) {
        return { success: false, error: error.message };
    }
}



module.exports = {
    getBooks,
    getBookById,
    insertBook,
    deleteBookById,
    editBook
}