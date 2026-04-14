
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })  
export class Api {
  private base = 'https://railway.stepprojects.ge/api/';

  constructor(private http: HttpClient) {}

  getAll(endpoint: string) {
    return this.http.get(this.base + endpoint);
  }
  


    private base2 = 'https://railway.stepprojects.ge/api/';


  getAll2(endpoint: string) {
    return this.http.get(this.base2 + endpoint);
  }
}