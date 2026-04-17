import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Trainshelper {

  getSearch() {
    const data = localStorage.getItem('searchData');
    return data ? JSON.parse(data) : null;
  }

  setSearch(data: any) {
    localStorage.setItem('searchData', JSON.stringify(data));
  }
}

