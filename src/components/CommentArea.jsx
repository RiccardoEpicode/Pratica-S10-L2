import { useState, useEffect } from "react";
import AddComment from "./AddComment";

export default function CommentArea({ book }) {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    const fetchComments = async () => {
      if (!book?.asin) return;

      try {
        const res = await fetch(
          `https://striveschool-api.herokuapp.com/api/comments/${book.asin}`,
          {
            headers: {
              Authorization:
                "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OGUzYmNkYmNjZTkyYzAwMTU2OWI2YjAiLCJpYXQiOjE3NTk3NTU0ODMsImV4cCI6MTc2MDk2NTA4M30.xKdW6f14SzAjonRqb1TSyRV5zgYSwW5UO8IIl_RTjP0",
            },
          }
        );

        if (!res.ok) throw new Error("Errore nel caricamento dei commenti");

        const data = await res.json();
        setComments(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchComments();
  }, [book]);

  return (
    <div>
      <div className="text-center mb-3">
        <img
          src={book.img}
          alt={book.title}
          style={{
            width: "120px",
            height: "180px",
            objectFit: "cover",
            borderRadius: "6px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
          }}
        />
        <h6 className="mt-2 fw-bold">{book.title}</h6>
      </div>

      <h6 className="fw-bold">Commenti:</h6>
      {comments.length === 0 ? (
        <p className="text-muted">Nessun commento trovato.</p>
      ) : (
        <ul className="list-group list-group-flush">
          {comments.map((c) => (
            <li key={c._id} className="list-group-item small">
              <span>{c.comment}</span>
              <span className="float-end fw-bold">⭐ {c.rate}/5</span>
            </li>
          ))}
        </ul>
      )}

      <AddComment
        asin={book.asin}
        onCommentAdded={() => {
          const reloadComments = async () => {
            try {
              const res = await fetch(
                `https://striveschool-api.herokuapp.com/api/comments/${book.asin}`,
                {
                  headers: {
                    Authorization:
                      "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OGUzYmNkYmNjZTkyYzAwMTU2OWI2YjAiLCJpYXQiOjE3NTk3NTU0ODMsImV4cCI6MTc2MDk2NTA4M30.xKdW6f14SzAjonRqb1TSyRV5zgYSwW5UO8IIl_RTjP0",
                  },
                }
              );
              const data = await res.json();
              setComments(data);
            } catch (err) {
              console.error(err);
            }
          };
          reloadComments();
        }}
      />
    </div>
  );
}
