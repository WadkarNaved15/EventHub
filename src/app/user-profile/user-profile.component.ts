import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Event {
  id: number;
  name: string;
  date: string;
  time: string;
  location: string;
  image: string;
  review?: {
    rating: number;
    comment: string;
  };
}

@Component({
  selector: 'EventHub-user-profile',
  templateUrl: './user-profile.component.html',
  imports: [CommonModule,FormsModule],
  styleUrls: ['./user-profile.component.css']
})
export class UserProfileComponent implements OnInit {
  user = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    avatar: 'assets/user-avatar.jpg'
  };

  pastEvents: Event[] = [
    { id: 1, name: 'Tech Conference 2022', date: '2022-09-15', time: '09:00 AM', location: 'San Francisco, CA', image: 'assets/past-event-1.jpg' },
    { id: 2, name: 'Summer Music Festival', date: '2022-07-22', time: '02:00 PM', location: 'Austin, TX', image: 'assets/past-event-2.jpg' },
    { id: 4, name: 'Startup Pitch Night', date: '2023-01-30', time: '06:00 PM', location: 'Boston, MA', image: 'assets/past-event-3.jpg' },
  ];

  upcomingEvents: Event[] = [
    { id: 3, name: 'AI Summit 2023', date: '2023-11-10', time: '10:00 AM', location: 'New York, NY', image: 'assets/upcoming-event-1.jpg' },
    { id: 5, name: 'Green Energy Expo', date: '2023-12-05', time: '11:00 AM', location: 'Seattle, WA', image: 'assets/upcoming-event-2.jpg' },
    { id: 6, name: 'Digital Marketing Conference', date: '2023-10-15', time: '09:30 AM', location: 'Chicago, IL', image: 'assets/upcoming-event-3.jpg' },
  ];

  bookmarkedEvents: Event[] = [
    { id: 7, name: 'World Food Festival', date: '2023-10-20', time: '12:00 PM', location: 'Chicago, IL', image: 'assets/bookmarked-event-1.jpg' },
    { id: 8, name: 'International Film Gala', date: '2023-11-30', time: '07:00 PM', location: 'Los Angeles, CA', image: 'assets/bookmarked-event-2.jpg' },
    { id: 9, name: 'Blockchain Summit', date: '2023-09-25', time: '10:00 AM', location: 'Miami, FL', image: 'assets/bookmarked-event-3.jpg' },
  ];

  activeTab: 'past' | 'upcoming' | 'bookmarked' = 'upcoming';
  isEditingProfile = false;
  editedUser = { ...this.user };

  ngOnInit() {
    // Any initialization logic can go here
  }

  setActiveTab(tab: 'past' | 'upcoming' | 'bookmarked') {
    this.activeTab = tab;
  }

  getActiveEvents(): Event[] {
    switch (this.activeTab) {
      case 'past':
        return this.pastEvents;
      case 'upcoming':
        return this.upcomingEvents;
      case 'bookmarked':
        return this.bookmarkedEvents;
    }
  }

  cancelBooking(eventId: number) {
    this.upcomingEvents = this.upcomingEvents.filter(event => event.id !== eventId);
  }

  addReview(eventId: number, rating: number, comment: string) {
    const event = this.pastEvents.find(e => e.id === eventId);
    if (event) {
      event.review = { rating, comment };
    }
  }

  startEditingProfile() {
    this.isEditingProfile = true;
    this.editedUser = { ...this.user };
  }

  saveProfile() {
    this.user = { ...this.editedUser };
    this.isEditingProfile = false;
  }

  cancelEditingProfile() {
    this.isEditingProfile = false;
  }
}