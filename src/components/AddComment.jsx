import { useState } from "react";

export default function AddComment({ asin, onCommentAdded }) {
  const [formData, setFormData] = useState({
    comment: "",
    rate: "1",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newComment = {
      comment: formData.comment,
      rate: formData.rate,
      elementId: asin,
    };

    try {
      const res = await fetch(
        "https://striveschool-api.herokuapp.com/api/comments/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization:
              "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OGUzYmNkYmNjZTkyYzAwMTU2OWI2YjAiLCJpYXQiOjE3NTk3NTU0ODMsImV4cCI6MTc2MDk2NTA4M30.xKdW6f14SzAjonRqb1TSyRV5zgYSwW5UO8IIl_RTjP0",
          },
          body: JSON.stringify(newComment),
        }
      );

      if (!res.ok) throw new Error("Errore nell'invio del commento");

      alert("Commento aggiunto con successo ✅");
      setFormData({ comment: "", rate: "1" });

      if (onCommentAdded) {
        onCommentAdded();
      }
    } catch (err) {
      console.error(err);
      alert("Errore nell'aggiungere il commento ❌");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-3">
      <div className="mb-2">
        <label className="form-label">Commento</label>
        <input
          type="text"
          className="form-control"
          name="comment"
          value={formData.comment}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-2">
        <label className="form-label">Voto</label>
        <select
          className="form-select"
          name="rate"
          value={formData.rate}
          onChange={handleChange}
        >
          <option value="1">⭐</option>
          <option value="2">⭐⭐</option>
          <option value="3">⭐⭐⭐</option>
          <option value="4">⭐⭐⭐⭐</option>
          <option value="5">⭐⭐⭐⭐⭐</option>
        </select>
      </div>

      <button type="submit" className="btn btn-primary btn-sm">
        Aggiungi Commento
      </button>
    </form>
  );
}
