import { BookRepository } from '../../../domain/repositories/books/book.repository';
export class BorrowBookUseCase {
  constructor(private readonly bookRepository: BookRepository) {}

  async execute(bookId: string): Promise<void> {
    const book = await this.bookRepository.findById(bookId);
    if (!book) throw new Error('Book not found');

    book.borrowBook();
    await this.bookRepository.save(book);
  }
}