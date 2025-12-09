import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Performer } from '../interfaces/user.interface';
import { environment } from '../../environments/environment';

interface EventTypes {
  id: number;
  name: string;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class PerformerService {

  constructor(private http: HttpClient) { }


  private readonly API_URL = environment.api_endpoint
  getEventTypes() : Observable<EventTypes[]> {
    return this.http.get<EventTypes[]>(`${this.API_URL}/event-types`);
  }

  getPerformers() : Observable<Performer[]> {
    return this.http.get<Performer[]>(`${this.API_URL}/performers`);
  }

}
