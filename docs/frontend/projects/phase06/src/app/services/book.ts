import { computed, Injectable, signal } from '@angular/core';
import { Book } from '../../models/book.model';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  private readonly STORAGE_KEY = 'book_collection';

  private booksSignal = signal<Book[]>(this.loadFromStorage());

  readonly books = this.booksSignal.asReadonly();

  readonly booksCount = computed(() => this.booksSignal().length);

  constructor() {
  }

  getBooks() : Book[] {
    return this.books();
  }

  getBookById(id: string) : Book | undefined {
    return this.books().find(b => b.id === id)
  }

  addBook(book : Omit<Book, "id">) : void {
    const newBook: Book = {
      ...book,
      id: this.generateId()
    }

    this.booksSignal.update(books => [...books, newBook]);
    this.saveToStorage();
  }

  updateBook(updatedBook : Book) : void {
    this.booksSignal.update(books =>
    books.map(book => book.id === updatedBook.id?updatedBook:book));

    this.saveToStorage();
  }

  deleteBook(id: string) : void {
    this.booksSignal.update(books => books.filter(b => b.id !== id));
    this.saveToStorage();
  }

  private loadFromStorage(): Book[] {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  private saveToStorage(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.books()));
  }

  private generateId() :string {
    return crypto.randomUUID();
  }
}
