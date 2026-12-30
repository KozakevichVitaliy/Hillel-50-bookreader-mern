import type { Book } from "../../types/types";
import BookItem from "./BookItem";

interface BooksListProps {
  books: Book[];
}

const BooksList = ({ books }: BooksListProps) => {
  
  return (
    <ul className="books-grid">
      {books.map((book) => <BookItem key={book.id} book={book} />)}
    </ul>
  );
};

export default BooksList;