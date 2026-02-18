import { Component, inject, OnInit } from '@angular/core';
import { SeriesService } from '../../services/series.service';
import { Serie } from '../../models/serie.interface';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {
  series: Serie[] = [];
  loading = true;

  private seriesService = inject(SeriesService);

  ngOnInit(): void {
    this.seriesService.getAll().subscribe(data => {
      this.series = data;
      this.loading = false;
    });
  }
}
