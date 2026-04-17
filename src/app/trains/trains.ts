import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Api } from '../services/api';

@Component({
  selector: 'app-trains',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trains.html',
  styleUrl: './trains.scss'
})
export class Trains implements OnInit {

  trains: any[] = [];
  loading = false;
  error = false;

  constructor(private api: Api) {}

  ngOnInit(): void {
    const searchData = JSON.parse(localStorage.getItem('searchData') || '{}');

    if (!searchData.fromName) return;

    this.loading = true;

    this.api.getAll(
      `getdeparture?from=${searchData.fromName}&to=${searchData.toName}&date=${searchData.date}`
    ).subscribe({
      next: (resp: any) => {
        this.trains = Array.isArray(resp) ? resp : (resp.data || []);
        console.log(this.trains);
        this.loading = false;
      },
      error: () => {
        this.error = true;
        this.loading = false;
      }
    });
  }
}