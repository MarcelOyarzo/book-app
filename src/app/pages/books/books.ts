import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { BookService } from '../../services/book.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-books',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './books.html',
  styleUrl: './books.css'
})

export class BooksComponent implements OnInit {

  books: any[] = [];

  constructor(
    private bookService: BookService,
    private router: Router,
    private cdr: ChangeDetectorRef  // ← lägg till denna
  ) {}

  ngOnInit() {
    this.loadBooks();
  }

  loadBooks() {
    this.bookService.getBooks().subscribe({
      next: (data: any) => {
        this.books = data;
        this.cdr.detectChanges();  // ← tvingar Angular att uppdatera vyn
      },
      error: (err) => { console.error(err); }
    });
  }

  deleteBook(id: number) {
    this.bookService.deleteBook(id).subscribe(() => {
      this.loadBooks();
    });
  }
}