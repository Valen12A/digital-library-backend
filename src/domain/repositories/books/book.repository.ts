import { Book } from '../../entities/books/book.entity';

export interface BookRepository {
  findById(id: string): Promise<Book | null>;
  save(book: Book): Promise<void>;
}