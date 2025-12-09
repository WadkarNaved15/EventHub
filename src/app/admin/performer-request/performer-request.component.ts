import { AdminService } from './../admin.service';
import { Component , OnInit , Input , Output , EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, Validators ,ReactiveFormsModule} from '@angular/forms';
import { Performer} from '../../interfaces/user.interface';
import { CommonModule } from '@angular/common';


interface User {
  user_id? : number;
  username : string;
  email : string;
}

@Component({
  selector: 'EventHub-performer-request',
  imports: [CommonModule,FormsModule,ReactiveFormsModule],
  templateUrl: './performer-request.component.html',
  styleUrl: './performer-request.component.css'
})
export class PerformerRequestComponent implements OnInit {
  performers: Performer[] = [];
  filteredPerformers: Performer[] = [];
  statusFilter: 'all' | 'pending' | 'accepted' | 'rejected' = 'all';
  searchTerm: string = '';
  rejectionForm: FormGroup;
  selectedPerformer: Performer | null = null;
  selectedUser: User | null = null;

  constructor(private fb: FormBuilder,private adminService: AdminService) {
    this.rejectionForm = this.fb.group({
      rejectionReason: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.adminService.getPerformersRequest().subscribe(performers => {
      this.performers = performers;
    }) 
    this.applyFilters();
  }

  applyFilters() {
    this.filteredPerformers = this.performers.filter(performer => {
      const matchesStatus = this.statusFilter === 'all' || performer.request_status === this.statusFilter;
      const matchesSearch = performer.stage_name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                            performer.genre.toLowerCase().includes(this.searchTerm.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }

  acceptRequest(performer: Performer) {
    performer.request_status = 'accepted';
    performer.updated_at = new Date().toISOString();
    // In a real application, you would call a service to update the status
    this.adminService.updatePerformerRequest(performer).subscribe();
    this.applyFilters();
  }

  showRejectionForm(performer: Performer) {
    this.selectedPerformer = performer;
    this.rejectionForm.reset();
    this.fetchUserDetails(performer.user_id);
  }

  rejectRequest() {
    if (this.selectedPerformer && this.rejectionForm.valid) {
      this.selectedPerformer.request_status = 'rejected';
      this.selectedPerformer.rejection_reason = this.rejectionForm.get('rejectionReason')?.value;
      this.selectedPerformer.updated_at = new Date().toISOString();
      // In a real application, you would call a service to update the status
      this.selectedPerformer = null;
      this.selectedUser = null;
      this.applyFilters();
    }
  }

  viewDetails(performer: Performer) {
    this.selectedPerformer = performer;
    this.fetchUserDetails(performer.user_id);
  }

  fetchUserDetails(userId: number) {
    // In a real application, you would call a service to fetch user details
      this.adminService.getUserById(userId).subscribe(user => {
        this.selectedUser = user;
        console.log(this.selectedUser);
      })
  }

  closeModal() {
    this.selectedPerformer = null;
    this.selectedUser = null;
  }
}