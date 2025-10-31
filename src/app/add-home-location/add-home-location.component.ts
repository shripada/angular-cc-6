import {
  Component,
  HostListener,
  inject,
  signal,
  WritableSignal,
} from '@angular/core';
import {
  ReactiveFormsModule,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { NavigationStart, Router } from '@angular/router';
import { filter } from 'rxjs';
import { HousingLocationService } from '../services/housing-location.service';
import { HighlightDirective } from '../directives/highlight.directive';

@Component({
  selector: 'app-add-home-location',
  imports: [ReactiveFormsModule, HighlightDirective],
  templateUrl: './add-home-location.component.html',
  styleUrl: './add-home-location.component.css',
})
export class AddHomeLocationComponent {
  private readonly housingService = inject(HousingLocationService);
  //   export interface HousingLocationInfo {
  //   id: number; // Not applicable for user
  //   name: string; // is a simple text input
  //   city: string; // this can be a select input field with pre populated list of cities
  //   state: string; // simple text input
  //   photo: string; // input with type file, but for now, we go with string
  //   availableUnits: number; // input string
  //   wifi: boolean; // check
  //   isPremium: boolean; // radio
  // }

  cities = signal([
    { value: 'delhi', display: 'Delhi' },
    { value: 'mumbai', display: 'Mumbai' },
    { value: 'kolkata', display: 'Kolkata' },
    { value: 'bengaluru', display: 'Bengaluru' },
    { value: 'mangalore', display: 'Mangalore' },
    { value: 'chennai', display: 'Chennai' },
  ]);

  router = inject(Router);

  locationForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(6)]),
    city: new FormControl('', Validators.required),
    state: new FormControl('', Validators.required),
    photo: new FormControl(''),
    availableUnits: new FormControl(0),
    wifi: new FormControl(false),
    isPremium: new FormControl(false),
  });

  onSubmit() {
    // TODO: Use EventEmitter with form value
    console.warn(this.locationForm.value);
    this.housingService.createNewLocation({
      id: 0,
      name: this.locationForm.value.name ?? '',
      city: this.locationForm.value.city ?? '',
      state: this.locationForm.value.state ?? '',
      photo:
        'https://angular.dev/assets/images/tutorials/common/i-do-nothing-but-love-lAyXdl1-Wmc-unsplash.jpg',
      availableUnits: this.locationForm.value.availableUnits ?? 0,
      wifi: this.locationForm.value.wifi ?? false,
      isPremium: this.locationForm.value.isPremium ?? false,
      laundry: false,
    });

    this.onClose();
  }

  onClose() {
    this.router.navigate(['home'], { skipLocationChange: true });
  }
}
