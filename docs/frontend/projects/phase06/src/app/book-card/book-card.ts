import { Component, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Book } from '../../models/book.model';

@Component({
  selector: 'app-book-card',
  standalone: true,
  imports: [MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './book-card.html',
  styleUrl: './book-card.css',
})
export class BookCard {
  // ورودی کتاب
  book = input.required<Book>();

  // خروجی‌ها برای ویرایش و حذف
  edit = output<Book>();
  delete = output<string>();

  onEdit() {
    this.edit.emit(this.book());
  }

  onDelete() {
    this.delete.emit(this.book().id);
  }
}
