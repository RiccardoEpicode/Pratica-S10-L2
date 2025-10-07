import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

import MyNav from "./components/NavFooter/MyNav";
import Footer from "./components/NavFooter/Footer";
import Welcome from "./components/Welcome";

import BookList from "./components/BookList";
import fantasyBooks from "./data/books/fantasy.json";
import horrorBooks from "./data/books/horror.json";
import historyBooks from "./data/books/history.json";
import romanceBooks from "./data/books/romance.json";
import scifiBooks from "./data/books/scifi.json";

import BackToTop from "./components/BackToTop";
import ReturnToCategories from "./components/ReturnToCategories";
import CategoryNav from "./components/CategoryNav";

export default function App() {
  return (
    <>
      <MyNav />
      <Welcome />
      <CategoryNav />

      <h2 id="fantasy" className="text-center mt-5">
        Fantasy
      </h2>
      <ReturnToCategories />
      <BookList books={fantasyBooks} />

      <h2 id="horror" className="text-center mt-5">
        Horror
      </h2>
      <ReturnToCategories />
      <BookList books={horrorBooks} />

      <h2 id="history" className="text-center mt-5">
        History
      </h2>
      <ReturnToCategories />
      <BookList books={historyBooks} />

      <h2 id="romance" className="text-center mt-5">
        Romance
      </h2>
      <ReturnToCategories />
      <BookList books={romanceBooks} />

      <h2 id="scifi" className="text-center mt-5">
        Sci-Fi
      </h2>
      <ReturnToCategories />
      <BookList books={scifiBooks} />

      <BackToTop />
      <Footer />
    </>
  );
}
