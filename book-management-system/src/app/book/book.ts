import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Book as BookModel } from '../models/book.model';

const STORAGE_KEY = 'books';

@Component({
  selector: 'app-book',
  imports: [FormsModule],
  templateUrl: './book.html',
  styleUrl: './book.scss',
})
export class Book {
  title: string = '';
  author: string = '';

  addBook(title: string, author: string): void {
    const books = this.getBooks();
    const newBook: BookModel = {
      id: Date.now(),
      title,
      author,
    };
    books.push(newBook);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  }

  getBooks(): BookModel[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  deleteBook(id: number): void {
    const books = this.getBooks().filter((book) => book.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
  }
}
