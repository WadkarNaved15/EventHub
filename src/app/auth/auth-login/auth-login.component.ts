import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormGroup, FormsModule ,ReactiveFormsModule, FormBuilder, Validators} from '@angular/forms';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { User } from '../../interfaces/user.interface';

@Component({
  selector: 'EventHub-auth-login',
  imports: [CommonModule,FormsModule,ReactiveFormsModule],
  templateUrl: './auth-login.component.html',
  styleUrl: './auth-login.component.css'
})
export class AuthLoginComponent {
  loginForm!: FormGroup;
  rememberMe = false;
  showPassword = false;


  @Input() showLogin: boolean = true;

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]]
    });
  }

    onSubmitLogin() {
      if (this.loginForm.valid) {
        const user : User = this.loginForm.value;
        this.authService.login(user).subscribe({
          next:(response)=>{
            if(response.success){
              this.router.navigate(['/']);
            }else{
              console.log(response);
            }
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
}
