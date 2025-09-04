import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { StorageService } from '../storage/storage.service';
import { Observable } from 'rxjs';

const BASIC_URL = 'http://localhost:8080/';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  constructor(private http: HttpClient) {}

  getEmployeeTasksById(): Observable<any> {
    const headers = this.createAuthorizationHeader();
    //console.log('Token envoyé:', headers.get('Authorization')); // Log pour déboguer
    return this.http.get(BASIC_URL + 'api/employee/tasks', { headers });
  }

  updateStatus(id: number, status: string): Observable<any> {
    const headers = this.createAuthorizationHeader();
    //console.log('Token envoyé:', headers.get('Authorization')); // Log pour déboguer
    return this.http.get(BASIC_URL + `api/employee/task/${id}/${status}`, {
      headers,
    });
  }

  getTaskById(id: number): Observable<any> {
    const headers = this.createAuthorizationHeader();
    return this.http.get(BASIC_URL + 'api/employee/task/' + id, { headers });
  }

  createComment(id: number, content: string): Observable<any> {
    const headers = this.createAuthorizationHeader();
    return this.http.post(
      `${BASIC_URL}api/employee/task/comment/${id}`,
      { content },
      { headers }
    );
  }

  getCommentsByTask(id: number): Observable<any> {
    const headers = this.createAuthorizationHeader();
    return this.http.get(BASIC_URL + 'api/employee/comments/' + id, { headers });
  }

  private createAuthorizationHeader(): HttpHeaders {
    const token = StorageService.getToken();
    console.log('Token brut:', token); // Log pour déboguer
    return new HttpHeaders().set('Authorization', 'Bearer ' + token);
  }
}
