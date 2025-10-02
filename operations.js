const fs = require("fs")

// get data in books.json
const jsonData = JSON.parse(fs.readFileSync("books.json"))

// create data to insert
const newData = {
        "id": "3",
        "nome": "my new book"
}

// insert data
fs.writeFileSync("books.json", JSON.stringify([...jsonData, newData]))
