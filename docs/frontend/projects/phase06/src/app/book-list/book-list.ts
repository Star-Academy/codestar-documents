import { Component, inject } from '@angular/core';
import { BookService } from '../services/book';
import { MatButton } from '@angular/material/button';
import { BookCard } from '../book-card/book-card';
import { Book } from '../../models/book.model';
import { MatDialog } from '@angular/material/dialog';
import { DialogBookForm } from '../dialog-book-form/dialog-book-form';

@Component({
  imports: [MatButton, BookCard],
  selector: 'app-book-list',
  styleUrl: './book-list.css',
  templateUrl: './book-list.html',
})
export class BookList {
  private bookService = inject(BookService);
  readonly dialog = inject(MatDialog);

  books = this.bookService.books;
  booksCount = this.bookService.booksCount;

  onDeleteBook(id: string) {
    this.bookService.deleteBook(id);
  }

  onEditBook(book: Book) {
    this.openDialog("1000", "800", book)
  }

  openDialog(enterAnimationDuration: string, exitAnimationDuration: string, book?:Book): void {
    const dialogRef = this.dialog.open(DialogBookForm, {
      width: '450px',
      enterAnimationDuration,
      exitAnimationDuration,
      data: book ?? null
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        console.log('داده دریافت شده:', result);
        this.bookService.updateBook(result);
      }
    });
  }
}
