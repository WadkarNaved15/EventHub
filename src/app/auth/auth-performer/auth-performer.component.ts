import { CommonModule } from '@angular/common';
import { AuthService } from './../auth.service';
import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'EventHub-auth-performer',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './auth-performer.component.html',
  styleUrl: './auth-performer.component.css'
})
export class AuthPerformerComponent implements OnInit {
  performerRequestForm!: FormGroup;

  @Input() showPerformerUpgrade: boolean = true;
  @Input() showLogin: boolean = false;

  @Output() updatePerformerUpgradeForm = new EventEmitter<boolean>();
  @Output() updateShowLogin = new EventEmitter<boolean>();

  constructor(private fb: FormBuilder, private authService: AuthService) {}

  ngOnInit(): void {
    // Initialize the form with the required validators
    this.performerRequestForm = this.fb.group({
      stageName: ['', [Validators.required]],
      genre: ['', [Validators.required]],
      bio: ['', [Validators.required, Validators.maxLength(1000)]],
      socialMediaLinks: this.fb.array([]), // Initialize an empty FormArray for social media links
      experience: ['', [Validators.required]],
      performanceHistory: [''] // Optional field
    });
  }

  // Getter for social media links FormArray
  get socialMediaLinks(): FormArray {
    return this.performerRequestForm.get('socialMediaLinks') as FormArray;
  }

  // Method to add a social media link
  addSocialMediaLink(): void {
    const linkControl = this.fb.control('', [
      Validators.required,
      Validators.pattern('https?://.+') // Simple URL pattern validation
    ]);
    this.socialMediaLinks.push(linkControl);
  }

  // Method to remove a social media link
  removeSocialMediaLink(index: number): void {
    this.socialMediaLinks.removeAt(index);
  }

  onSubmit(): void {
    if (this.performerRequestForm.valid) {
      // Convert FormArray of links to a plain array of strings
      const formValue = { ...this.performerRequestForm.value };
      formValue.socialMediaLinks = formValue.socialMediaLinks.map((control: any) => control);

      this.authService.performerRequest(formValue)
        .subscribe(response => {
          // Handle response here (e.g., show success message)
        }, error => {
          // Handle error here (e.g., show error message)
        });
    }
  }

  closeRequestForm() {
    this.updatePerformerUpgradeForm.emit(false);
    this.updateShowLogin.emit(true);
  }
}
