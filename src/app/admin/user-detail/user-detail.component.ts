import { CommonModule } from '@angular/common';
import { Component ,Input,Output,EventEmitter} from '@angular/core';
import { Performer } from '../../interfaces/user.interface';
import { FormGroup ,FormBuilder,Validators} from '@angular/forms';

@Component({
  selector: 'EventHub-user-detail',
  imports: [CommonModule],
  templateUrl: './user-detail.component.html',
  styleUrl: './user-detail.component.css'
})
export class UserDetailComponent {

  @Input() isOpen = false
  @Input() title = ""
  @Output() close = new EventEmitter<void>()

  closeModal() {
    this.close.emit()
  }
}
