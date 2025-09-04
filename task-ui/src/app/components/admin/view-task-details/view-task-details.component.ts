import { Component } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { AdminService } from '../../../services/admin/admin.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, ɵInternalFormsSharedModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';
import { MatCard, MatCardContent, MatCardHeader, MatCardSubtitle, MatCardTitle } from '@angular/material/card';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-view-task-details',
  imports: [RouterModule, MatCard, MatButtonModule, MatDividerModule, CommonModule, MatIconModule, MatInputModule, ɵInternalFormsSharedModule, ReactiveFormsModule, MatCardContent, MatCardHeader, MatCardTitle, MatCardSubtitle],
  templateUrl: './view-task-details.component.html',
  styleUrl: './view-task-details.component.scss'
})
export class ViewTaskDetailsComponent {

  taskId!: number

  taskData: any;

  comments: any;

  commentForm!: FormGroup;


  constructor(private service: AdminService, private activatedRoute: ActivatedRoute, private fb: FormBuilder, private snackbar: MatSnackBar) { 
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
