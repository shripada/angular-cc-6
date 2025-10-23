import { Component, Input, input } from '@angular/core';
import { HousingLocationInfo } from '../types/housing-location';

@Component({
  selector: 'app-housing-location',
  imports: [],
  templateUrl: './housing-location.component.html',
  styleUrl: './housing-location.component.css',
})
export class HousingLocationComponent {
  info = input.required<HousingLocationInfo>();
  // @Input({ required: true }) info!: HousingLocationInfo;
}
