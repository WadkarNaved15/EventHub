import { Component } from '@angular/core';
import { EventsListComponent } from "./events-list/events-list.component";

@Component({
  selector: 'EventHub-events',
  imports: [EventsListComponent],
  templateUrl: './events.component.html',
  styleUrl: './events.component.css'
})
export class EventsComponent {

}
