import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EventsService, Event } from '../events.service';  // Import the EventDetail interface

@Component({
  selector: 'EventHub-event-detail',
  templateUrl: './event-detail.component.html',
  styleUrls: ['./event-detail.component.css'],
  imports: [CommonModule],
})
export class EventDetailComponent implements OnInit {
  event: Event | null = null;  // Set event type to EventDetail
  isBookmarked: boolean = false;  // Default state for bookmark
  ticketQuantity: number = 1;  // Default ticket quantity

  constructor(
    private eventService: EventsService,
    private route: ActivatedRoute  // ActivatedRoute to get route params
  ) {}

  ngOnInit() {
    this.route.params.subscribe((params) => {
      const eventId = +params['id'];  // Convert the string ID to a number
      this.eventService.getEventById(eventId).subscribe((event: Event) => {
        this.event = event;  // Assign the event to `event` of type `EventDetail`
      });
    });
  }

  toggleBookmark() {
    if (this.event) {
      this.isBookmarked = !this.isBookmarked;  // Toggle bookmark status
    }
  }

  bookTickets() {
    if (this.event && this.ticketQuantity > 0 && this.ticketQuantity <= this.event.availableTicketsCount) {
      console.log(`Booking ${this.ticketQuantity} tickets for ${this.event.name}`);
      // In a real application, you would call a service to process the booking
      this.event.availableTicketsCount -= this.ticketQuantity;
    }
  }

  incrementTickets() {
    if (this.event && this.ticketQuantity < this.event.availableTicketsCount) {
      this.ticketQuantity++;
    }
  }

  decrementTickets() {
    if (this.ticketQuantity > 1) {
      this.ticketQuantity--;
    }
  }
}
