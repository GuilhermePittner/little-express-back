const express = require("express")
const bookRoute = require("./routes/book")

const app = express()
const port = 8000


/* creating route 
app.get('/', (req, res) => {
    
    // sending a response to user
    res.send("Heyy")
})
*/


app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use('/api/books', bookRoute);

app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`);
});