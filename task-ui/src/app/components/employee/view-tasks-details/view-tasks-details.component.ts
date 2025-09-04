import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, ɵInternalFormsSharedModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCard, MatCardContent, MatCardHeader, MatCardSubtitle, MatCardTitle } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { EmployeeService } from '../../../services/employee/employee.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-view-tasks-details',
  imports: [RouterModule, MatCard, MatButtonModule, MatDividerModule, CommonModule, MatIconModule, MatInputModule, ɵInternalFormsSharedModule, ReactiveFormsModule, MatCardContent, MatCardHeader, MatCardTitle, MatCardSubtitle],
  templateUrl: './view-tasks-details.component.html',
  styleUrl: './view-tasks-details.component.scss'
})
export class ViewTasksDetailsComponent {

   taskId!: number

  taskData: any;

  comments: any;

  commentForm!: FormGroup;


  constructor(private service: EmployeeService, private activatedRoute: ActivatedRoute, private fb: FormBuilder, private snackbar: MatSnackBar) { 
    this.taskId = this.activatedRoute.snapshot.params["id"];
  }

  ngOnInit(){
    this.getTaskById();
    this.getComments();
    this.commentForm = this.fb.group({
      content: [null, Validators.required]
    });
  }

  getTaskById(){
    this.service.getTaskById(this.taskId).subscribe((res)=>{
      this.taskData = res;
      console.log(res);
    });
  }

  getComments(){
    this.service.getCommentsByTask(this.taskId).subscribe((res)=>{
      this.comments = res;
      console.log(res);
    });
  }
  

  publishComment(){
    this.service.createComment(this.taskId, this.commentForm.get("content")?.value).subscribe((res)=>{
      if(res.id != null){
        this.snackbar.open("Commentaire publié avec succès", "Fermer", {duration: 3000});
        this.getComments();
      }
      else{
        this.snackbar.open("Erreur lors de la publication du commentaire", "Fermer", {duration: 3000});
      }
    }); 
  }


}
