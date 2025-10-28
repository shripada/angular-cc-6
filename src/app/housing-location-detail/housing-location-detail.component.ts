import { Component, inject, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-housing-location-detail',
  imports: [],
  templateUrl: './housing-location-detail.component.html',
  styleUrl: './housing-location-detail.component.css',
})
export class HousingLocationDetailComponent {
  // We should be able to read the route param which is nothing but the id.
  private readonly id: WritableSignal<string | null> = signal(null);
  private route = inject(ActivatedRoute);
  constructor() {
    this.id.set(this.route.snapshot.paramMap.get('id'));
    const snapshot = this.route.snapshot;
    console.log({
      url: snapshot.url, // https://www.angular.dev
      // Route parameters object: {id: '123'}
      params: snapshot.params,
      // Query parameters object: {role: 'admin', status: 'active'}
      queryParams: snapshot.queryParams, // Query parameters
    });
  }
}
