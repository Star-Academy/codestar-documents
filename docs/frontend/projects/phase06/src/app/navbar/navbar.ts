import { Component, inject, Input } from '@angular/core';
import {  MatButtonModule } from '@angular/material/button';
import { MatCard, MatCardModule } from '@angular/material/card';
import {
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { DialogBookForm } from '../dialog-book-form/dialog-book-form';
import { BookService } from '../services/book';

@Component({
  imports: [MatButtonModule, MatCardModule],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  @Input() title!: string;

  addBook = () => {
    this.openDialog('1000', '800');
  };

  readonly dialog = inject(MatDialog);
  private bookService = inject(BookService);

  openDialog(enterAnimationDuration: string, exitAnimationDuration: string): void {
    const dialogRef = this.dialog.open(DialogBookForm, {
      width: '450px',
      enterAnimationDuration,
      exitAnimationDuration,
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        console.log('داده دریافت شده:', result);
        this.bookService.addBook(result);
      }
    })
  }
}


