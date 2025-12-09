import { CommonModule } from "@angular/common"
import { Component, Inject } from "@angular/core"
import { MatDialogModule } from "@angular/material/dialog"
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog"

@Component({
  selector: 'EventHub-event-details-modal',
  imports: [MatDialogModule,CommonModule],
  templateUrl: './event-details-modal.component.html',
  styleUrl: './event-details-modal.component.css'
})

export class EventDetailsModalComponent {
  constructor(
    public dialogRef: MatDialogRef<EventDetailsModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  onClose(): void {
    this.dialogRef.close()
  }
}
