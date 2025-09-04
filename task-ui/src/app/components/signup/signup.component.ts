import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule, NgIf } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../services/auth/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-signup',
  imports: [RouterModule, MatCardModule, MatFormFieldModule, MatIconModule, ReactiveFormsModule, MatInputModule, MatButtonModule],
  standalone: true,
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.scss'
})
export class SignupComponent {

  signupForm!: FormGroup;
  hidePassword: boolean = true;

  constructor(private fb: FormBuilder, private authService: AuthService, private snackbar: MatSnackBar, private router: Router) { 
    this.signupForm = this.fb.group({
      name: [null, [Validators.required]],
      email: [null, [Validators.required, Validators.email]],
      password: [null, [Validators.required]],
      confirmPassword: [null, [Validators.required]]
    });
  }

  togglePasswordVisibility(){
    this.hidePassword = !this.hidePassword;
  }

  onSubmit(){
    console.log(this.signupForm.value);

    const password = this.signupForm.get('password')?.value;
    const confirmPassword = this.signupForm.get('confirmPassword')?.value;

    if(password !== confirmPassword)
    {
      this.snackbar.open("Password do not match", "close", {duration: 5000, panelClass:"error-snackbar"});
      return;
    }

    this.authService.signup(this.signupForm.value).subscribe((res)=>{
      console.log(res);
      if(res.id != null) {
        this.snackbar.open("Registration Successful! Please Login.", "close", {duration: 5000});
        this.router.navigateByUrl("/login");
      }
      else{
        this.snackbar.open("Registration Failed! Please try again.", "close", {duration: 5000, panelClass:"error-snackbar"});
      }
    })

  }

}
