import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from './auth.service';
import { User } from '../interfaces/user.interface';
import { Router } from '@angular/router';
import { AuthPerformerComponent } from "./auth-performer/auth-performer.component";
import { AuthForgotPasswordComponent } from "./auth-forgot-password/auth-forgot-password.component";
import { AuthLoginComponent } from "./auth-login/auth-login.component";
import { AuthRegisterComponent } from './auth-register/auth-register.component';
@Component({
  selector: 'EventHub-auth',
  templateUrl: './auth.component.html',
  imports: [CommonModule, FormsModule, ReactiveFormsModule, AuthPerformerComponent, AuthForgotPasswordComponent, AuthLoginComponent,AuthRegisterComponent],
  styleUrls: [ "./auth.component.css"]
})
export class AuthComponent {

  performerUpgradeForm!: FormGroup;

  showLogin = true;
  showPerformerUpgrade = false;
  showForgotPassword = false;



  constructor(private fb: FormBuilder,private authService:AuthService, private router: Router) {
   
  }



  toggleForm() {
    this.showLogin = !this.showLogin;
    this.showForgotPassword = false;
  }

  showUpgradeForm() {
    this.showPerformerUpgrade = true;
    this.showLogin = false;
    this.showForgotPassword = false;
  }

  toggleForgotPassword() {
    this.showForgotPassword = !this.showForgotPassword;
    this.showLogin = !this.showForgotPassword;
  }



}
