
import { Component, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-event-filter',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './event-filter.html',
  styleUrl: './event-filter.css'
})
export class EventFilter {
  search: string = '';
  category: string = '';

  @Output() filterChange = new EventEmitter<{
    search: string;
    category: string;
  }>();

  onFilterChange(): void {
    this.filterChange.emit({
      search: this.search,
      category: this.category
    });
  }

  onClearFilters(): void {
    this.search = '';
    this.category = '';
    this.onFilterChange();
  }
}
