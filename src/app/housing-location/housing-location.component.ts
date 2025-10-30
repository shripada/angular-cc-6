import {
  Component,
  EventEmitter,
  inject,
  Input,
  input,
  Output,
  output,
} from '@angular/core';
import { HousingLocationInfo } from '../types/housing-location';
import {
  HousingLocationInfoVM,
  HousingLocationService,
} from '../services/housing-location.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-housing-location',
  imports: [],
  templateUrl: './housing-location.component.html',
  styleUrl: './housing-location.component.css',
  // providers: [HousingLocationService],
})
export class HousingLocationComponent {
  router = inject(Router);
  service: HousingLocationService = inject(HousingLocationService);
  info = input.required<HousingLocationInfoVM>();
  onSelected = output<{
    housingInfo: HousingLocationInfoVM;
    selected: boolean;
  }>();

  isChecked: boolean = false;

  // @Output() onSelected = new EventEmitter<{
  //   housingInfo: HousingLocationInfo;
  //   selected: boolean;
  // }>();
  // @Input({ required: true }) info!: HousingLocationInfo;

  onCheckboxChanged(event: Event) {
    event.stopPropagation();
    console.log('Checkbox got selected/unselcted');
    const isChecked = (event.target as HTMLInputElement).checked;
    console.log('Checkbox checked state:', isChecked);

    this.isChecked = isChecked;

    this.onSelected.emit({ housingInfo: this.info(), selected: isChecked });
  }

  onCardClicked() {
    this.router.navigate(['home', this.info().id]);
  }
}
