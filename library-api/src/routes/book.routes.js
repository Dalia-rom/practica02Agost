const express = require("express");
const BookController = require("../controllers/book.controller");

const router = express.Router();
const bookController = new BookController();

router.get("/", bookController.getAllBooks.bind(bookController));
router.get("/:id", bookController.getBookById.bind(bookController));
router.post("/", bookController.createBook.bind(bookController));
router.put("/:id", bookController.updateBook.bind(bookController));
router.delete("/:id", bookController.deleteBook.bind(bookController));

module.exports = router;