import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { BookList } from './book-list/book-list';

@Component({
  imports: [RouterOutlet, Navbar,BookList],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Book Collection Manager');
}
