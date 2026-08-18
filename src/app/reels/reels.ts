import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reels',
  standalone: true,
  imports: [CommonModule],   // 👈 necesario para ngFor
  templateUrl: './reels.html',
  styleUrl: './reels.scss'
})
export class Reels implements OnInit {

  reels: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {

    console.log('hoa');

    this.http.get<any[]>('assets/reels.json').subscribe(
      res => {
        this.reels = res;
      },
      err => console.error(err)
    );

  }

  goToReel(url: string) {
    window.open(url, "_blank");
  }

}