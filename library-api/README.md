# Library API

This project is a RESTful API for managing a library system, including books, students, and book loans. It is built using Node.js, Express, PostgreSQL, and Sequelize.

## Project Structure

```
library-api
├── src
│   ├── controllers
│   │   ├── book.controller.js
│   │   ├── student.controller.js
│   │   └── loan.controller.js
│   ├── models
│   │   ├── book.model.js
│   │   ├── student.model.js
│   │   ├── loan.model.js
│   │   └── index.js
│   ├── routes
│   │   ├── book.routes.js
│   │   ├── student.routes.js
│   │   └── loan.routes.js
│   ├── config
│   │   └── db.config.js
│   └── app.js
├── package.json
├── .env
└── README.md
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd library-api
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file in the root directory and add your PostgreSQL database connection details:
   ```
   DB_HOST=localhost
   DB_PORT=5432
   DB_USER=your_username
   DB_PASSWORD=your_password
   DB_NAME=your_database
   ```

## Usage

1. Start the server:
   ```
   npm start
   ```

2. The API will be running on `http://localhost:3000`.

## API Endpoints

### Books
- `GET /api/books` - Retrieve all books
- `GET /api/books/:id` - Retrieve a book by ID
- `POST /api/books` - Create a new book
- `PUT /api/books/:id` - Update a book by ID
- `DELETE /api/books/:id` - Delete a book by ID

### Students
- `GET /api/students` - Retrieve all students
- `GET /api/students/:id` - Retrieve a student by ID
- `POST /api/students` - Create a new student
- `PUT /api/students/:id` - Update a student by ID
- `DELETE /api/students/:id` - Delete a student by ID

### Loans
- `POST /api/loans` - Create a new loan
- `GET /api/loans/student/:studentId` - Retrieve loans by student ID
- `PUT /api/loans/:id/return` - Mark a book as returned

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License.