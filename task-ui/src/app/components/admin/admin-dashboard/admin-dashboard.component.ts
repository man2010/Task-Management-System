import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AdminService } from '../../../services/admin/admin.service';
import { MatCard } from "@angular/material/card";
import { MatButtonModule } from "@angular/material/button";
import { MatDividerModule } from '@angular/material/divider';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { M } from "../../../../../node_modules/@angular/material/form-field.d-CMA_QQ0R";
import { MatLabel } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormBuilder, FormGroup, ɵInternalFormsSharedModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-admin-dashboard',
  imports: [RouterModule, MatCard, MatButtonModule, MatDividerModule, CommonModule, MatIconModule, MatInputModule, ɵInternalFormsSharedModule, ReactiveFormsModule],
  standalone: true,
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.scss'
})
export class AdminDashboardComponent {


  listOfTasks: any[] = [];
  searchForm!: FormGroup;

  constructor(private service: AdminService, private snackbar: MatSnackBar, private fb: FormBuilder) { 
    this.getTasks();

    this.searchForm = this.fb.group({
      title: [null]
    });
  }

  getTasks(){
    this.service.getAllTasks().subscribe((res)=>{
      this.listOfTasks = res;
      console.log(res);
    });
  }

  deleteTask(id: number){
    this.service.deleteTask(id).subscribe((res)=>{
      this.snackbar.open("Task Deleted Successfully!", "close", {duration: 5000});
      this.getTasks();
    });
  }

  searchTask(){
    this.listOfTasks = [];  
    const title = this.searchForm.get('title')?.value;
    //console.log('Searching for title:', title);
    this.service.searchTask(title).subscribe((res)=>{
      this.listOfTasks = res;
      console.log('Search results:', res);
    });
  }

}
