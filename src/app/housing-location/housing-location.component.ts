import {
  Component,
  EventEmitter,
  Input,
  input,
  Output,
  output,
} from '@angular/core';
import { HousingLocationInfo } from '../types/housing-location';

@Component({
  selector: 'app-housing-location',
  imports: [],
  templateUrl: './housing-location.component.html',
  styleUrl: './housing-location.component.css',
})
export class HousingLocationComponent {
  info = input.required<HousingLocationInfo>();
  onSelected = output<{
    housingInfo: HousingLocationInfo;
    selected: boolean;
  }>();
  // @Output() onSelected = new EventEmitter<{
  //   housingInfo: HousingLocationInfo;
  //   selected: boolean;
  // }>();
  // @Input({ required: true }) info!: HousingLocationInfo;

  onCheckboxChanged(event: Event) {
    console.log('Checkbox got selected/unselcted');
    const isChecked = (event.target as HTMLInputElement).checked;
    console.log('Checkbox checked state:', isChecked);

    this.onSelected.emit({ housingInfo: this.info(), selected: isChecked });
  }
}
