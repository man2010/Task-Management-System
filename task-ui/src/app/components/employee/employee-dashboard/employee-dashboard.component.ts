import { Component } from '@angular/core';
import { EmployeeService } from '../../../services/employee/employee.service';
import { ReactiveFormsModule, ɵInternalFormsSharedModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';
import { MatCard } from '@angular/material/card';
import { RouterModule } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatMenuModule } from '@angular/material/menu';

@Component({
  selector: 'app-employee-dashboard',
  imports: [RouterModule, MatCard, MatMenuModule, MatButtonModule, MatDividerModule, CommonModule, MatIconModule, MatInputModule, ɵInternalFormsSharedModule, ReactiveFormsModule],
  standalone: true,
  templateUrl: './employee-dashboard.component.html',
  styleUrl: './employee-dashboard.component.scss'
})
export class EmployeeDashboardComponent {

  listOfTasks: any[] = [];

  constructor(private service: EmployeeService, private snackbar: MatSnackBar) {
    this.getTasks();
   }

  getTasks(){
    this.service.getEmployeeTasksById().subscribe((res)=>{
      this.listOfTasks = res;
      console.log(res);
    });
  }

  updateStatus(id: number, status: string) {
    this.service.updateStatus(id, status).subscribe((res) => {
       if(res.id != null){
        this.snackbar.open('Task Status updated successfully', 'Close', { duration: 3000 });
        this.getTasks(); // Refresh the task list to show updated status
       }  
       else{
        this.snackbar.open('Failed to update status', 'Close', { duration: 3000 });
       }
    });
  }


}
