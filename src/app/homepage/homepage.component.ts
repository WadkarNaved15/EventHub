import { CommonModule } from '@angular/common';
import { Component , OnInit } from '@angular/core';
import { EventsService, Event } from '../events/events.service'; 
import { EventCardComponent } from '../event-card/event-card.component';
import { Router } from '@angular/router';

@Component({
  selector: 'EventHub-homepage',
  templateUrl: './homepage.component.html',
  imports: [CommonModule,EventCardComponent],
  styleUrl: './homepage.component.css'
})
export class HomepageComponent implements OnInit {
  featuredEvents: Event[] = [];
  constructor(private eventsService: EventsService, private router: Router) {

  }
  ngOnInit(): void {
    this.eventsService.getAllEvents().subscribe((events) => {
      this.featuredEvents = events.slice(0, 4);
    })
  }

  navigateToEvents() {
    this.router.navigate(['/events']);
  }
}