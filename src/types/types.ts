export interface Book {
  id: string;
  author: string;
  title: string;
  publishedAt: number;
  rating: number;
  reviews: BookReview[];
  description: string;
  tags: string[];
}

interface BookReview {
  author: string;
  publishedAt: string;
  text: string;
  rating: number;
}
