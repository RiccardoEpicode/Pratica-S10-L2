export default function SingleBook({ book, selected, onSelect }) {
  return (
    <div
      className={`card mb-3 me-3 ${selected ? "border border-danger" : ""}`}
      style={{ cursor: "pointer", width: "12rem" }}
      onClick={onSelect}
    >
      <img
        src={book.img}
        alt={book.title}
        className="card-img-top"
        style={{ height: "250px", objectFit: "cover" }}
      />
      <div className="card-body text-center">
        <p className="small">{book.title}</p>
      </div>
    </div>
  );
}
