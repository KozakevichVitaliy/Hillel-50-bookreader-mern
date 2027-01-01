export interface Book {
  id: string;
  authors: string[];
  title: string;
  year: number;
  rating: number;
  // reviews: BookReview[];
  description: string;
  subjects: string[];
  genre: string;
  cover: BookCover;
  openLibraryKey: null;
  createdAt: string;
}

interface BookCover {
  bg: string;
  fg: string;
}

// interface BookReview {
//   author: string;
//   publishedAt: string;
//   text: string;
//   rating: number;
// }
