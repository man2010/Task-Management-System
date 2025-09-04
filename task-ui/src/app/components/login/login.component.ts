import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { StorageService } from '../../services/storage/storage.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterModule, MatCardModule, MatFormFieldModule, MatIconModule, ReactiveFormsModule, MatInputModule, MatButtonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  loginForm! : FormGroup
  hidePassword = true;

  constructor(private fb: FormBuilder, private authService: AuthService, private snackbar: MatSnackBar, private router: Router) { 
    this.loginForm = this.fb.group({
      email: [null, [Validators.required, Validators.email]],
      password: [null, Validators.required]
    });
  }

  togglePasswordVisibility(){
    this.hidePassword = !this.hidePassword;
  }

  onSubmit(){
    console.log(this.loginForm.value);

    this.authService.login(this.loginForm.value).subscribe((res)=>{

      console.log(res);
      if(res.userId != null) {
        const user = {
          id: res.userId,
          role: res.userRole
        }
        StorageService.saveUser(user);
        StorageService.saveToken(res.jwt);
        if(StorageService.isAdminLoggedIn())
          this.router.navigateByUrl("/admin/dashboard");
        else if(StorageService.isEmployeeLoggedIn())
          this.router.navigateByUrl("/employee/dashboard");
        this.snackbar.open("Login Successful!", "close", {duration: 5000});
        //this.router.navigateByUrl("/dashboard");
      }
      else{
        this.snackbar.open("Login Failed! Please try again.", "close", {duration: 5000, panelClass:"error-snackbar"});
      }
    });


  }



}
