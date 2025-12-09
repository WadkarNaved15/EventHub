import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User , LoginResponse, Performer} from '../interfaces/user.interface';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly API_URL = environment.api_endpoint + '/users' ;

  constructor(private http: HttpClient) {}

  createUser(user: User): Observable<User> {
    return this.http.post<User>(`${this.API_URL}/register`, user);
  }
  login(user: User): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.API_URL}/login`, user);
  }

  performerRequest(performer: Performer): Observable<Performer> {
    return this.http.post<Performer>(`${this.API_URL}/performer-registration`, performer);
  }
}
