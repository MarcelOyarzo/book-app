import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { QuoteService } from '../../services/quote.service';

@Component({
  selector: 'app-quotes',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './quotes.html',
  styleUrl: './quotes.css'
})
export class QuotesComponent implements OnInit {

  quotes: any[] = [];
  newQuoteText = '';
  editingQuoteId: number | null = null;
  editingText = '';

  constructor(
    private quoteService: QuoteService,
    private cdr: ChangeDetectorRef  
  ) {}

  ngOnInit() {
    this.loadQuotes();
  }

  loadQuotes() {
    this.quoteService.getQuotes().subscribe((data: any) => {
      this.quotes = data;
      this.cdr.detectChanges();  // ← tvingar uppdatering
    });
  }

  addQuote() {
    if (!this.newQuoteText.trim()) return;
    this.quoteService.addQuote({ text: this.newQuoteText, bookId: null })
      .subscribe(() => {
        this.newQuoteText = '';
        this.loadQuotes();
      });
  }

  startEdit(quote: any) {
    this.editingQuoteId = quote.id;
    this.editingText = quote.text;
    this.cdr.detectChanges();  
  }

  saveEdit(id: number) {
    this.quoteService.updateQuote(id, { text: this.editingText, bookId: null })
      .subscribe(() => {
        this.editingQuoteId = null;
        this.loadQuotes();
      });
  }

  deleteQuote(id: number) {
    this.quoteService.deleteQuote(id).subscribe(() => this.loadQuotes());
  }
}