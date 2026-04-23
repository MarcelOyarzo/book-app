import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class QuoteService {
  private api = 'https://bookapi-0po6.onrender.com/api/Quotes';

  constructor(private http: HttpClient) {}

  getQuotes() {
    return this.http.get(this.api);
  }

  addQuote(q: any) {
    return this.http.post(this.api, q);
  }

  updateQuote(id: number, q: any) {
    return this.http.put(`${this.api}/${id}`, q);
  }

  deleteQuote(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }
}