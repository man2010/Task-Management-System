import { Component } from '@angular/core';
import { AdminService } from '../../../services/admin/admin.service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatNativeDateModule, MatOptionModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { CommonModule } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-update-task',
  imports: [RouterModule, MatCardModule, MatFormFieldModule, MatIconModule, ReactiveFormsModule, MatInputModule, MatButtonModule, MatDatepickerModule, MatNativeDateModule, CommonModule, MatSelectModule, MatOptionModule],
  templateUrl: './update-task.component.html',
  styleUrl: './update-task.component.scss'
})
export class UpdateTaskComponent {

  id!: number;
  
  updateTaskForm!: FormGroup;

  listOfEmployees: any[] = []; // Initialiser comme tableau vide

  listOfPriorities: any = ["LOW", "MEDIUM", "HIGH"];

  listOfTaskStatus: any = ["PENDING", "INPROGRESS", "COMPLETED", "DEFERRED","CANCELLED"];

  constructor(private service: AdminService, private route: ActivatedRoute, private fb: FormBuilder, private adminService: AdminService, private snackbar: MatSnackBar, private router: Router) { 
    this.id = this.route.snapshot.params['id'];
    this.getTaskById(this.id);
    this.getUsers();
    this.updateTaskForm = this.fb.group({
      employeeId: [null, [Validators.required]],
      title: [null, [Validators.required]],
      description: [null, [Validators.required]],
      dueDate: [null, [Validators.required]],
      priority: [null, [Validators.required]],
      taskStatus: [null, [Validators.required]]
    });
  }

  getTaskById(id: number){
    this.service.getTaskById(id).subscribe((res)=>{
      this.updateTaskForm.patchValue(res);
      console.log(res);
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

   updateTask(){
    console.log(this.updateTaskForm.value);
    this.adminService.updateTask(this.id, this.updateTaskForm.value).subscribe((res)=>{
      if(res.id != null) {
        this.snackbar.open("Task Updated Successfully!", "close", {duration: 5000});
        this.router.navigateByUrl("/admin/dashboard");
      } else {
        this.snackbar.open("Something went wrong", "ERROR", {duration: 5000});
      }
    });
   }

}
