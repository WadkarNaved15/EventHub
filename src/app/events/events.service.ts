import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'; // Import HttpClient for making HTTP requests
import { Observable } from 'rxjs';

// Define an interface for better type safety
export interface Event {
  id: number;
  name: string;
  date: string;
  time: string;
  location: string;
  image: string;
  summary: string;
  description: string;
  price: number;
  category: string;
  availableTickets: boolean;
  availableTicketsCount: number
}

@Injectable({
  providedIn: 'root', // Makes the service available application-wide
})
export class EventsService {
  private allEvents: Event[] = [];
  constructor(private http: HttpClient) {}

  /**
   * Get all events.
   * @returns Array of events
   */
  getAllEvents(): Observable<Event[]> {
    // return this.allEvents;
    return this.http.get<Event[]>('http://localhost:3000/api/events')
  }

  /**
   * Get an event by its ID.
   * @param id - The ID of the event to retrieve
   * @returns The event object or undefined if not found
   */
  getEventById(id: number): Observable<Event> {
    return this.http.get<Event>(`http://localhost:3000/api/events/${id}`)
  }
  
  /**
   * Filter events by category.
   * @param category - The category to filter events by
   * @returns An array of events matching the category
   */
  getEventsByCategory(category: string): Event[] {
    return this.allEvents.filter((event) => event.category === category);
  }

}
