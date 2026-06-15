# Bookshelf API
This project was developed as the final submission for the "Belajar Back-End Pemula dengan JavaScript" course on Dicoding, earning a perfect 5/5 rating upon completion by successfully meeting all evaluation criteria and recommendations.

## Tech Stack

- Node.js
- Express.js
- NanoID

## Features

- Add a new book
- Get all books
- Get book details by ID
- Update book information
- Delete a book
- Search books by name
- Filter books by reading status
- Filter books by finished status

## Project Structure

```text
bookshelf-api
│
├── src/
│   ├── bookshelf.js
│   ├── controller.js
│   ├── routes.js
│   └── server.js
│
├── package.json
└── README.md
```

## API Endpoints

### Add Book

```http
POST /books
```

### Get All Books

```http
GET /books
```

Optional query parameters:

```http
GET /books?name=harry
GET /books?reading=1
GET /books?finished=1
```

### Get Book Detail

```http
GET /books/:id
```

### Update Book

```http
PUT /books/:id
```

### Delete Book

```http
DELETE /books/:id
```

## Installation

### Clone Repository

```bash
git clone <repository-url>
cd bookshelf-api
```

### Install Dependencies

```bash
npm install
```

## Running the Application

```bash
npm start
```

The server will run on:

```text
http://localhost:9000
```
