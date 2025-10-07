import Form from "react-bootstrap/Form";

export default function CategoryNav() {
  const handleChange = (e) => {
    const value = e.target.value;
    if (value) {
      const section = document.getElementById(value);
      if (section) {
        section.scrollIntoView();
      }
    }
  };

  return (
    <div className="text-muted mx-2 mt-4">
      <h2 className="mx-3">Select the category:</h2>
      <Form.Select
        size=""
        aria-label="Select category"
        onChange={handleChange}
        className="mx-2"
      >
        <option value="fantasy">Fantasy</option>
        <option value="horror">Horror</option>
        <option value="history">History</option>
        <option value="romance">Romance</option>
        <option value="scifi">Sci-Fi</option>
      </Form.Select>
    </div>
  );
}
