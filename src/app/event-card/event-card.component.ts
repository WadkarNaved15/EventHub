import { Component, Input } from '@angular/core';
import { Event } from '../events/events.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'EventHub-event-card',
  templateUrl: './event-card.component.html',
  styleUrls: ['./event-card.component.css'],
  imports: [CommonModule]
})
export class EventCardComponent {
  @Input() event!: Event; // Input property to receive event details
  @Input() showSummary: boolean = false;
}
