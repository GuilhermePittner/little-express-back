const { Router } = require("express")
const { getAllBooks, getUniqueBook, postBooks, patchBooks, deleteBooks } = require("../controllers/bookControllers")
const router = Router()


//////////////////////
//   BOOKS ROUTES   //
//////////////////////
router.get('/', getAllBooks)
router.get('/:id', getUniqueBook)
// same as <id> in flask

router.post('/', postBooks)

router.patch('/:id', patchBooks)

router.delete('/:id', deleteBooks)


module.exports = router