import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EventsService, Event } from '../events.service'; 
import { EventCardComponent } from '../../event-card/event-card.component';

@Component({
  selector: 'EventHub-events-list',
  templateUrl: './events-list.component.html',
  styleUrls: ['./events-list.component.css'],
  imports: [CommonModule, FormsModule,EventCardComponent]// Import necessary modules
})
export class EventsListComponent implements OnInit {
  allEvents: Event[] = []; // Initialize to avoid undefined issues
  filteredEvents: Event[] = [];
  searchTerm: string = '';
  selectedCategory: string = '';
  categories: string[] = [];

  constructor(private eventsService: EventsService) {}

  ngOnInit() {
    this.eventsService.getAllEvents().subscribe({
      next: (events) => {
        this.allEvents = events;
        this.filteredEvents = events; // Initialize filteredEvents with the fetched events
        this.categories = Array.from(new Set(events.map((event) => event.category))); // Extract unique categories
      },
      error: (err) => {
        console.error('Failed to fetch events:', err);
      },
    }); 
  }
  
  /**
   * Filters events based on search term and selected category.
   */
  filterEvents() {
    this.filteredEvents = this.allEvents.filter(
      (event) =>
        (event.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
          event.location.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
          event.summary.toLowerCase().includes(this.searchTerm.toLowerCase())) &&
        (this.selectedCategory === '' || event.category === this.selectedCategory)
    );
  }

  /**
   * Triggered when the search term changes.
   */
  onSearchChange() {
    this.filterEvents();
  }

  /**
   * Triggered when the selected category changes.
   */
  onCategoryChange() {
    this.filterEvents();
  }
}
