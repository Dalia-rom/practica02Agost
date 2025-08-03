class BookController {
  async getAllBooks(req, res) {
    try {
      const books = await Book.findAll();
      res.status(200).json(books);
    } catch (error) {
      res.status(500).json({ message: "Error retrieving books", error });
    }
  }

  async getBookById(req, res) {
    const id = req.params.id;
    try {
      const book = await Book.findByPk(id);
      if (book) {
        res.status(200).json(book);
      } else {
        res.status(404).json({ message: "Book not found" });
      }
    } catch (error) {
      res.status(500).json({ message: "Error retrieving book", error });
    }
  }

  async createBook(req, res) {
    const { title, author, publicationYear, genre, available } = req.body;
    try {
      const newBook = await Book.create({ title, author, publicationYear, genre, available });
      res.status(201).json(newBook);
    } catch (error) {
      res.status(500).json({ message: "Error creating book", error });
    }
  }

  async updateBook(req, res) {
    const id = req.params.id;
    const { title, author, publicationYear, genre, available } = req.body;
    try {
      const [updated] = await Book.update({ title, author, publicationYear, genre, available }, {
        where: { id }
      });
      if (updated) {
        const updatedBook = await Book.findByPk(id);
        res.status(200).json(updatedBook);
      } else {
        res.status(404).json({ message: "Book not found" });
      }
    } catch (error) {
      res.status(500).json({ message: "Error updating book", error });
    }
  }

  async deleteBook(req, res) {
    const id = req.params.id;
    try {
      const deleted = await Book.destroy({
        where: { id }
      });
      if (deleted) {
        res.status(204).send();
      } else {
        res.status(404).json({ message: "Book not found" });
      }
    } catch (error) {
      res.status(500).json({ message: "Error deleting book", error });
    }
  }
}

module.exports = new BookController();