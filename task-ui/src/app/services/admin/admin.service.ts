import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { StorageService } from '../storage/storage.service';

const BASIC_URL = 'http://localhost:8080/';

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  constructor(private http: HttpClient) { }

  getUsers(): Observable<any> {
    const headers = this.createAuthorizationHeader();
    console.log('Token envoyé:', headers.get('Authorization')); // Log pour déboguer
    return this.http.get(BASIC_URL + 'api/admin/users', { headers });
  }



  postTask(taskDto: any): Observable<any> {
    const headers = this.createAuthorizationHeader();
    console.log('Token envoyé:', headers.get('Authorization')); // Log pour déboguer
    return this.http.post(BASIC_URL + 'api/admin/task', taskDto, { headers });
  }

 
  getAllTasks(): Observable<any> {
    const headers = this.createAuthorizationHeader();
    //console.log('Token envoyé:', headers.get('Authorization')); // Log pour déboguer
    return this.http.get(BASIC_URL + 'api/admin/tasks', { headers });
  }

  deleteTask(id: number): Observable<any> {
    const headers = this.createAuthorizationHeader();
    return this.http.delete(BASIC_URL + 'api/admin/task/' + id, { headers });
  }

  getTaskById(id: number): Observable<any> {
    const headers = this.createAuthorizationHeader();
    return this.http.get(BASIC_URL + 'api/admin/task/' + id, { headers });
  }

  updateTask(id: number, taskDto: any): Observable<any> {
    const headers = this.createAuthorizationHeader();
    console.log('Token envoyé:', headers.get('Authorization')); // Log pour déboguer
    return this.http.put(BASIC_URL + `api/admin/task/${id}`, taskDto, { headers });
  }

  searchTask(title: string): Observable<any> {
    const headers = this.createAuthorizationHeader();
    //console.log('Token envoyé:', headers.get('Authorization')); // Log pour déboguer
    return this.http.get(BASIC_URL + `api/admin/tasks/search/${title}`, { headers });
  }

   /*createComment(id: number, content: string): Observable<any> {
    const params = {
      content: content
    }
    const headers = this.createAuthorizationHeader();
    return this.http.post(BASIC_URL + 'api/admin/task/comment/' + id, null, { params: params ,headers });
  }*/

  createComment(id: number, content: string): Observable<any> {
  const headers = this.createAuthorizationHeader();
  return this.http.post(`${BASIC_URL}api/admin/task/comment/${id}`, { content }, { headers });
  }

  getCommentsByTask(id: number): Observable<any> {
    const headers = this.createAuthorizationHeader();
    return this.http.get(BASIC_URL + 'api/admin/comments/' + id, { headers });
  }



  private createAuthorizationHeader(): HttpHeaders {
    const token = StorageService.getToken();
    console.log('Token brut:', token); // Log pour déboguer
    return new HttpHeaders().set('Authorization', 'Bearer ' + token);
  }


}
