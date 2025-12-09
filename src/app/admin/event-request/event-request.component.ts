import { Component, type OnInit } from "@angular/core"
import { MatDialog } from "@angular/material/dialog"
import { EventDetailsModalComponent } from "./event-details-modal/event-details-modal.component"
import { AdminService } from "../admin.service"
import { CommonModule } from "@angular/common"
import {MatTableModule} from '@angular/material/table';
interface Event {
  id: number
  title: string
  date: string
  time: string
  venue: string
  status: "pending" | "approved" | "rejected"
}

@Component({
  selector: 'EventHub-event-request',
  imports: [CommonModule,MatTableModule],
  templateUrl: './event-request.component.html',
  styleUrl: './event-request.component.css'
})
export class EventRequestComponent implements OnInit {
  events: Event[] = []

  constructor(
    private adminService: AdminService,
    private dialog: MatDialog,
  ) {}

  ngOnInit() {
    this.loadEvents()
  }

  loadEvents() {
    // this.eventService.getEventRequests().subscribe(
    //   (data: Event[]) => {
    //     this.events = data
    //   },
    //   (error) => {
    //     console.error("Error fetching event requests:", error)
    //   },
    // )
    this.events = [
      {
        id: 1,
        title: "Event 1",
        date: "2023-08-01",
        time: "10:00 AM",
        venue: "Venue 1",
        status: "pending",
      },
      {
        id: 2,
        title: "Event 2",
        date: "2023-08-02",
        time: "11:00 AM",
        venue: "Venue 2",
        status: "approved",
      },
      {
        id: 3,
        title: "Event 3",
        date: "2023-08-03",
        time: "12:00 PM",
        venue: "Venue 3",
        status: "rejected",
      }
    ]
  }

  viewDetails(event: Event) {
    this.dialog.open(EventDetailsModalComponent, {
      width: "600px",
      data: { event: event },
    })
  }

  approveEvent(eventId: number) {
    // this.eventService.approveEvent(eventId).subscribe(
    //   () => {
    //     this.loadEvents()
    //   },
    //   (error) => {
    //     console.error("Error approving event:", error)
    //   },
    // )
  }

  rejectEvent(eventId: number) {
    // this.eventService.rejectEvent(eventId).subscribe(
    //   () => {
    //     this.loadEvents()
    //   },
    //   (error) => {
    //     console.error("Error rejecting event:", error)
    //   },
    // )
  }
}