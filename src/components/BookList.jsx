import { useState, useEffect } from "react";
import SingleBook from "./SingleBook";
import InputGroup from "react-bootstrap/InputGroup";
import Form from "react-bootstrap/Form";
import CommentArea from "./CommentArea";

export default function BookList({ books }) {
  const [search, setSearch] = useState("");
  const [selectedBook, setSelectedBook] = useState(null);

  const handleBookSelect = (book) => {
    setSelectedBook((prev) => (prev?.asin === book.asin ? null : book));
  };

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    if (selectedBook) {
      const commentSection = document.querySelector("#comment-section");
      if (commentSection) {
        commentSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [selectedBook]);

  return (
    <div className="container mt-4">
      <InputGroup size="lg" className="mb-3">
        <InputGroup.Text>Search Book</InputGroup.Text>
        <Form.Control
          placeholder="Type a book title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </InputGroup>

      <div className="row">
        <div className="col-md-8">
          <div className="row g-4">
            {filteredBooks.map((book) => (
              <SingleBook
                key={book.asin}
                book={book}
                selected={selectedBook?.asin === book.asin}
                onSelect={() => handleBookSelect(book)}
              />
            ))}
          </div>
        </div>

        <div className="col-md-4" id="comment-section">
          {selectedBook ? (
            <CommentArea book={selectedBook} />
          ) : (
            <div className="text-center mt-5 text-muted">
              📚 Seleziona un libro per vedere i commenti
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
