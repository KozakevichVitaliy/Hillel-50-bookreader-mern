import { Link } from "react-router";
import type { Book } from "../../types/types";
import styles from "./BookItem.module.scss";
import Button from "../Button/Button";

interface BookItemProps {
  book: Book;
  onClick?: () => void;
}

const BookItem = ({ book, onClick }: BookItemProps) => {
  const isAdded = false;

  return (
    // <li>
      <article className={styles['book-card']}>
        <Link 
          to={`/books/${book.id}`} 
          className={styles['book-card__cover-link']} 
          aria-label={`Відкрити книгу ${book.title}`}
        >
          <div className={styles['cover']}   
            style={{ 
              backgroundColor: book.cover.bg, 
              color: book.cover.fg 
            }}
          >
            <span className={styles['cover__title']}>{book.title}</span>
            <span className={styles['cover__author']}>{book.authors.join(', ')}</span>
          </div>
        </Link>
        <div className={styles['book-card__info']}>
          <Link 
            to={`/books/${book.id}`} 
            className={styles['book-card__title']}
          >
            {book.title}
          </Link>
          <span className={styles['book-card__meta']}>{book.authors.join(', ')} · {book.year}</span>
        </div>
        <Button 
          text="На полицю" 
          icon={isAdded ? <AddedIcon /> : <NotAddedIcon />} 
          onClick={onClick}  
        />
      </article>
    // </li>
  )
}

const AddedIcon = () => {
  return (
    <svg 
      width="16" 
      height="16" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor"
      strokeWidth="2.4" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      aria-hidden="true"
    >
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  )
}

const NotAddedIcon = () => {
  return (
    <svg 
      width="16" 
      height="16" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor"
      strokeWidth="2.4" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      aria-hidden="true"
    >
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  )
}

export default BookItem