import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class BookService {

  // private api = 'http://localhost:5057/api/Books';
    private api = 'https://bookapi-0po6.onrender.com/api/Books';
    
  constructor(private http: HttpClient) {}

  getBooks() {
    return this.http.get<any[]>(this.api);
  }

  getBook(id: number) {
    return this.http.get<any>(`${this.api}/${id}`);
  }

  addBook(book: any) {
    return this.http.post(this.api, book);
  }

  updateBook(id: number, book: any) {
    return this.http.put(`${this.api}/${id}`, book);
  }

  deleteBook(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }
}