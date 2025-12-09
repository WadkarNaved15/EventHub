import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Performer,User } from '../interfaces/user.interface';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  private readonly API_URL = environment.api_endpoint;
  private readonly ADMIN_API_URL = environment.api_endpoint + '/admin';
  constructor(private http: HttpClient) { }

  getUserById(id : number):Observable<User>{
     return this.http.get<User>(`${this.API_URL}/users/${id}`);
  }
  getPerformersRequest(): Observable<Performer[]> {
    return this.http.get<Performer[]>(`${this.ADMIN_API_URL}/performer-request`);
  }

  updatePerformerRequest(performer: Performer): Observable<Performer> {
    return this.http.put<Performer>(`${this.ADMIN_API_URL}/performer-request/${performer.request_id}`, performer);
  }

}
