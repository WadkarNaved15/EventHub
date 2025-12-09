import { FormsModule, ReactiveFormsModule ,FormGroup, FormBuilder, Validators} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Component, Input , Output, EventEmitter } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'EventHub-auth-forgot-password',
  imports: [CommonModule,FormsModule,ReactiveFormsModule],
  templateUrl: './auth-forgot-password.component.html',
  styleUrls: ['./auth-forgot-password.component.css']
})
export class AuthForgotPasswordComponent {
  forgotPasswordForm!: FormGroup;

  @Input() showLogin: boolean = false;
  @Input() showForgotPassword: boolean = true;

  @Output() updateShowLogin = new EventEmitter<boolean>();
  @Output() updateShowForgotPassword = new EventEmitter<boolean>();

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.forgotPasswordForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  onSubmitForgotPassword() {
    if (this.forgotPasswordForm.valid) {
      console.log('Forgot password form submitted', this.forgotPasswordForm.value);
    }
  }
  closeForgotPassword() {
    this.updateShowForgotPassword.emit(false); // Emit false to hide forgot password form
    this.updateShowLogin.emit(true); // Emit true to show the login form
  }
}
