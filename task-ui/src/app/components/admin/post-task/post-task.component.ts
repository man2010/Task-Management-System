import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AdminService } from '../../../services/admin/admin.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatNativeDateModule, MatOptionModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { CommonModule } from '@angular/common';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
@Component({
  selector: 'app-post-task',
  imports: [RouterModule, MatCardModule, MatFormFieldModule, MatIconModule, ReactiveFormsModule, MatInputModule, MatButtonModule, MatDatepickerModule, MatNativeDateModule, CommonModule, MatSelectModule, MatOptionModule],
  templateUrl: './post-task.component.html',
  styleUrl: './post-task.component.scss'
})
export class PostTaskComponent {

  taskForm!: FormGroup;

  listOfEmployees: any[] = []; // Initialiser comme tableau vide

  listOfPriorities: any = ["LOW", "MEDIUM", "HIGH"];

  constructor(private adminService: AdminService, private fb: FormBuilder, private snackbar: MatSnackBar, private router: Router) {
    this.getUsers();
    this.taskForm = this.fb.group({
      employeeId: [null, [Validators.required]],
      title: [null, [Validators.required]],
      description: [null, [Validators.required]],
      dueDate: [null, [Validators.required]],
      priority: [null, [Validators.required]]
    });
   }

   getUsers() {
    this.adminService.getUsers().subscribe({
      next: (res) => {
        this.listOfEmployees = res;
        console.log('Employés chargés:', res);
      },
      error: (err) => {
        console.error('Erreur lors du chargement des employés:', err);
        // Optionnel : Afficher un message à l'utilisateur (par exemple, via MatSnackBar)
      }
    });
  }

   postTask(){
    console.log(this.taskForm.value);
    this.adminService.postTask(this.taskForm.value).subscribe((res)=>{
      if(res.id != null) {
        this.snackbar.open("Task Posted Successfully!", "close", {duration: 5000});
        this.router.navigateByUrl("/admin/dashboard");
      } else {
        this.snackbar.open("Something went wrong", "ERROR", {duration: 5000});
      }
    });
   }

}
