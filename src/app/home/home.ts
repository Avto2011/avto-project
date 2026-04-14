import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Api } from '../services/api';
import { Train } from '../models/train';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink,FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home implements OnInit {

  trains: Train[] = [];
  stations: any[] = [];
  loading = false;
  error = false;

  fromStation = '';
  toStation = '';
  date = '';

  constructor(private api: Api) {}

  ngOnInit() {
    this.api.getAll('stations').subscribe({
      next: (resp: any) => {
        this.stations = resp;
      },
      error: (err: any) => {
        console.error(err);
      }
    });
  }

  search() {
    if (!this.fromStation || !this.toStation || !this.date) return;

    this.loading = true;
    this.error = false;
    this.trains = [];

    this.api.getAll(`getdeparture?from=${this.fromStation}&to=${this.toStation}&date=${this.date}`).subscribe({
      next: (resp: any) => {
        this.trains = Array.isArray(resp) ? resp : (resp.data || resp.trains || []);
        this.loading = false;
      },
      error: (err: any) => {
        console.error(err);
        this.error = true;
        this.loading = false;
      }
    });
  }
}