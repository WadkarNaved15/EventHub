import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule, ReactiveFormsModule ,FormGroup, FormBuilder, Validators} from '@angular/forms';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { User } from '../../interfaces/user.interface';

@Component({
  selector: 'EventHub-auth-register',
  imports: [CommonModule,FormsModule,ReactiveFormsModule],
  templateUrl: './auth-register.component.html',
  styleUrl: './auth-register.component.css'
})
export class AuthRegisterComponent {
  registrationForm: FormGroup;
  @Input() showLogin: boolean = false

  showPassword = false;
  
  passwordCriteria = {
    hasMinLength: false,
    hasUpperCase: false,
    hasLowerCase: false,
    hasNumber: false,
    hasSpecialChar: false
  };

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    
    this.registrationForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8), Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)]],
      confirmPassword: ['', Validators.required],
      termsAccepted: [false, Validators.requiredTrue]
    }, { validator: this.passwordMatchValidator });
  }

  passwordMatchValidator(form: FormGroup) {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');
    return password && confirmPassword && password.value === confirmPassword.value
      ? null : { mismatch: true };
  }

    getPasswordStrength() {
      const password = this.registrationForm.get('password')?.value || '';
      if (password.length >= 8 && /[A-Z]/.test(password) && /[a-z]/.test(password) && /\d/.test(password) && /[@$!%*?&]/.test(password)) {
        return 'strong';
      } else if (password.length >= 8 && /[A-Z]/.test(password) && /[a-z]/.test(password) && /\d/.test(password) && !/[@$!%*?&]/.test(password)) {
        return 'medium';
      } else if (password.length >= 8 && /[A-Z]/.test(password) && /[a-z]/.test(password) && !/\d/.test(password) && !/[@$!%*?&]/.test(password)) {
        return 'weak';
      } else {
        return 'very weak';
      }
    }

    onPasswordInput(event: Event) {
      const password = (event.target as HTMLInputElement).value;
      this.passwordCriteria = {
        hasMinLength: password.length >= 8,
        hasUpperCase: /[A-Z]/.test(password),
        hasLowerCase: /[a-z]/.test(password),
        hasNumber: /\d/.test(password),
        hasSpecialChar: /[@$!%*?&]/.test(password)
      };
    }
  

    onSubmitRegistration() {
      if (this.registrationForm.valid) {
        const user:User = this.registrationForm.value;
        this.authService.createUser(user).subscribe({
          next:(response)=>{
            console.log('Registration form submitted', response);
            this.router.navigate(['/']);
          },
          error:(error)=>{
            console.log(error);
          }
        })
      }
    }
    
    togglePasswordVisibility() {
      this.showPassword = !this.showPassword;
    }
  loginWithGoogle() {
    console.log('Login with Google');
  }

  loginWithFacebook() {
    console.log('Login with Facebook');
  }
}
