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

@Component({
  selector: 'app-housing-location',
  imports: [],
  templateUrl: './housing-location.component.html',
  styleUrl: './housing-location.component.css',
  // providers: [HousingLocationService],
})
export class HousingLocationComponent {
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
    console.log('Checkbox got selected/unselcted');
    const isChecked = (event.target as HTMLInputElement).checked;
    console.log('Checkbox checked state:', isChecked);

    this.isChecked = isChecked;

    this.onSelected.emit({ housingInfo: this.info(), selected: isChecked });
  }
}
