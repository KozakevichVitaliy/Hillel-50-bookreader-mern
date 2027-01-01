import type { Book } from "../../types/types";
import BookItem from "./BookItem";
import styles from "./BooksList.module.scss";

interface BooksListProps {
  books: Book[];
}

const BooksList = ({ books }: BooksListProps) => {
  
  return (
    <ul className={styles['book-grid']}>
      {books.map((book) => <BookItem key={book.id} book={book} />)}
    </ul>
  );
};

export default BooksList;