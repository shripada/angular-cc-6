import {
  Component,
  inject,
  signal,
  Signal,
  WritableSignal,
} from '@angular/core';
import { HousingLocationComponent } from '../housing-location/housing-location.component';
import { HousingLocationInfo } from '../types/housing-location';
import {
  HousingLocationInfoVM,
  HousingLocationService,
} from '../services/housing-location.service';
import { DropShadowComponent } from '../drop-shadow/drop-shadow.component';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterOutlet } from '@angular/router';

// const baseUrl = 'https://angular.dev/assets/images/tutorials/common';
// const allHousingLocations: HousingLocationInfo[] = [
//   {
//     id: 0,
//     name: 'Acme Fresh Start Housing',
//     city: 'Chicago',
//     state: 'IL',
//     photo: `${baseUrl}/bernard-hermant-CLKGGwIBTaY-unsplash.jpg`,
//     availableUnits: 4,
//     wifi: true,
//     laundry: true,
//     isPremium: true,
//   },
//   {
//     id: 1,
//     name: 'A113 Transitional Housing',
//     city: 'Santa Monica',
//     state: 'CA',
//     photo: `${baseUrl}/brandon-griggs-wR11KBaB86U-unsplash.jpg`,
//     availableUnits: 0,
//     wifi: false,
//     laundry: true,
//     isPremium: true,
//   },
//   {
//     id: 2,
//     name: 'Warm Beds Housing Support',
//     city: 'Juneau',
//     state: 'AK',
//     photo: `${baseUrl}/i-do-nothing-but-love-lAyXdl1-Wmc-unsplash.jpg`,
//     availableUnits: 1,
//     wifi: false,
//     laundry: false,
//     isPremium: false,
//   },
//   {
//     id: 3,
//     name: 'Homesteady Housing',
//     city: 'Chicago',
//     state: 'IL',
//     photo: `${baseUrl}/ian-macdonald-W8z6aiwfi1E-unsplash.jpg`,
//     availableUnits: 1,
//     wifi: true,
//     laundry: false,
//     isPremium: false,
//   },
//   {
//     id: 4,
//     name: 'Happy Homes Group',
//     city: 'Gary',
//     state: 'IN',
//     photo: `${baseUrl}/krzysztof-hepner-978RAXoXnH4-unsplash.jpg`,
//     availableUnits: 1,
//     wifi: true,
//     laundry: false,
//     isPremium: false,
//   },
//   {
//     id: 5,
//     name: 'Hopeful Apartment Group',
//     city: 'Oakland',
//     state: 'CA',
//     photo: `${baseUrl}/r-architecture-JvQ0Q5IkeMM-unsplash.jpg`,
//     availableUnits: 2,
//     wifi: true,
//     laundry: true,
//     isPremium: true,
//   },
//   {
//     id: 6,
//     name: 'Seriously Safe Towns',
//     city: 'Oakland',
//     state: 'CA',
//     photo: `${baseUrl}/phil-hearing-IYfp2Ixe9nM-unsplash.jpg`,
//     availableUnits: 5,
//     wifi: true,
//     laundry: true,
//     isPremium: true,
//   },
//   {
//     id: 7,
//     name: 'Hopeful Housing Solutions',
//     city: 'Oakland',
//     state: 'CA',
//     photo: `${baseUrl}/r-architecture-GGupkreKwxA-unsplash.jpg`,
//     availableUnits: 2,
//     wifi: true,
//     laundry: true,
//     isPremium: true,
//   },
//   {
//     id: 8,
//     name: 'Seriously Safe Towns',
//     city: 'Oakland',
//     state: 'CA',
//     photo: `${baseUrl}/saru-robert-9rP3mxf8qWI-unsplash.jpg`,
//     availableUnits: 10,
//     wifi: false,
//     laundry: false,
//     isPremium: false,
//   },
//   {
//     id: 9,
//     name: 'Capital Safe Towns',
//     city: 'Portland',
//     state: 'OR',
//     photo: `${baseUrl}/webaliser-_TPTXZd9mOo-unsplash.jpg`,
//     availableUnits: 6,
//     wifi: true,
//     laundry: true,
//     isPremium: true,
//   },
// ];

@Component({
  selector: 'app-home',
  imports: [
    HousingLocationComponent,
    DropShadowComponent,
    FormsModule,
    RouterLink,
    RouterOutlet,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  providers: [HousingLocationService],
})
export class HomeComponent {
  private housingService: HousingLocationService = inject(
    HousingLocationService
  );
  selectedLocations: Signal<HousingLocationInfoVM[]> =
    this.housingService.selectedLocations;

  housingLocations: Signal<HousingLocationInfoVM[]> =
    this.housingService.housingLocations;

  searchText: string = '';

  onSelected({
    housingInfo,
    selected,
  }: {
    housingInfo: HousingLocationInfoVM;
    selected: boolean;
  }) {
    this.housingService.selectHousingInfo(housingInfo, selected);
  }

  onPremiumButtonClicked() {
    this.housingService.togglePremiumOfSelectedLocations();
  }

  onSearch() {
    console.log(this.searchText);
  }
}
