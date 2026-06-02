import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Book as BookModel } from '../models/book.model';

const STORAGE_KEY = 'books';

@Component({
  selector: 'app-book',
  imports: [FormsModule],
  templateUrl: './book.html',
  styleUrl: './book.scss',
})
export class Book implements OnInit {
  title: string = '';
  author: string = '';
  books: BookModel[] = [];

  ngOnInit(): void {
    this.books = this.getBooks();
  }

  addBook(title: string, author: string): void {
    const newBook: BookModel = {
      id: Date.now(),
      title,
      author,
    };
    this.books.push(newBook);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.books));
    this.title = '';
    this.author = '';
  }

  getBooks(): BookModel[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  deleteBook(id: number): void {
    this.books = this.books.filter((book) => book.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.books));
  }
}
