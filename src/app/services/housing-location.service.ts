import { computed, Injectable, signal, WritableSignal } from '@angular/core';
import { HousingLocationInfo } from '../types/housing-location';

export interface HousingLocationInfoVM extends HousingLocationInfo {
  selected: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class HousingLocationService {
  static count = 0;
  constructor() {
    HousingLocationService.count++;
    console.log('Number of instances:', HousingLocationService.count);
  }
  private baseUrl = 'https://angular.dev/assets/images/tutorials/common';
  private readonly _housingLocations: WritableSignal<HousingLocationInfoVM[]> =
    signal(
      [
        {
          id: 0,
          name: 'Acme Fresh Start Housing',
          city: 'Chicago',
          state: 'IL',
          photo: `${this.baseUrl}/bernard-hermant-CLKGGwIBTaY-unsplash.jpg`,
          availableUnits: 4,
          wifi: true,
          laundry: true,
          isPremium: true,
        },
        {
          id: 1,
          name: 'A113 Transitional Housing',
          city: 'Santa Monica',
          state: 'CA',
          photo: `${this.baseUrl}/brandon-griggs-wR11KBaB86U-unsplash.jpg`,
          availableUnits: 0,
          wifi: false,
          laundry: true,
          isPremium: true,
        },
        {
          id: 2,
          name: 'Warm Beds Housing Support',
          city: 'Juneau',
          state: 'AK',
          photo: `${this.baseUrl}/i-do-nothing-but-love-lAyXdl1-Wmc-unsplash.jpg`,
          availableUnits: 1,
          wifi: false,
          laundry: false,
          isPremium: false,
        },
        {
          id: 3,
          name: 'Homesteady Housing',
          city: 'Dallas',
          state: 'IL',
          photo: `${this.baseUrl}/ian-macdonald-W8z6aiwfi1E-unsplash.jpg`,
          availableUnits: 1,
          wifi: true,
          laundry: false,
          isPremium: false,
        },
        {
          id: 4,
          name: 'Happy Homes Group',
          city: 'Gary',
          state: 'IN',
          photo: `${this.baseUrl}/krzysztof-hepner-978RAXoXnH4-unsplash.jpg`,
          availableUnits: 1,
          wifi: true,
          laundry: false,
          isPremium: false,
        },
        {
          id: 5,
          name: 'Hopeful Apartment Group',
          city: 'Oakland',
          state: 'CA',
          photo: `${this.baseUrl}/r-architecture-JvQ0Q5IkeMM-unsplash.jpg`,
          availableUnits: 2,
          wifi: true,
          laundry: true,
          isPremium: true,
        },
        {
          id: 6,
          name: 'Seriously Safe Towns',
          city: 'Bengaluru',
          state: 'CA',
          photo: `${this.baseUrl}/phil-hearing-IYfp2Ixe9nM-unsplash.jpg`,
          availableUnits: 5,
          wifi: true,
          laundry: true,
          isPremium: true,
        },
        {
          id: 7,
          name: 'Hopeful Housing Solutions',
          city: 'Mangalore',
          state: 'CA',
          photo: `${this.baseUrl}/r-architecture-GGupkreKwxA-unsplash.jpg`,
          availableUnits: 2,
          wifi: true,
          laundry: true,
          isPremium: true,
        },
        {
          id: 8,
          name: 'Seriously Safe Towns',
          city: 'Udupi',
          state: 'CA',
          photo: `${this.baseUrl}/saru-robert-9rP3mxf8qWI-unsplash.jpg`,
          availableUnits: 10,
          wifi: false,
          laundry: false,
          isPremium: false,
        },
        {
          id: 9,
          name: 'Capital Safe Towns',
          city: 'Portland',
          state: 'OR',
          photo: `${this.baseUrl}/webaliser-_TPTXZd9mOo-unsplash.jpg`,
          availableUnits: 6,
          wifi: true,
          laundry: true,
          isPremium: true,
        },
      ].map((info) => ({ ...info, selected: false }))
    );
  public readonly housingLocations = this._housingLocations.asReadonly();

  public readonly selectedLocations = computed(() =>
    this.housingLocations().filter((hl) => hl.selected)
  );

  selectHousingInfo(info: HousingLocationInfoVM, selected: boolean) {
    this._housingLocations.update((prevLocations) => {
      const newLocations = prevLocations.map((locationInfo) => {
        if (locationInfo === info) {
          locationInfo.selected = selected;
        }
        return locationInfo;
      });
      return newLocations;
    });
  }

  togglePremiumOfSelectedLocations() {
    this._housingLocations.update((prevLocations) =>
      prevLocations.map((l) => {
        if (l.selected) {
          const newLocation = { ...l, isPremium: !l.isPremium };
          return newLocation;
        }
        return l;
      })
    );
  }

  locationWithId(id: string): HousingLocationInfoVM | undefined {
    return this._housingLocations().find(
      (location) => location.id === Number(id)
    );
  }

  idOfPreviousLocation(id: string) {
    const indexOfCurrent = this._housingLocations().findIndex(
      (location) => location.id === Number(id)
    );

    if (indexOfCurrent === -1) {
      return indexOfCurrent;
    }

    // get the previous index and if it is zero, wrap to the last index
    let prevIndex = indexOfCurrent - 1;
    if (prevIndex === -1) {
      prevIndex = this._housingLocations().length - 1;
    }

    return String(prevIndex);
  }

  idOfNextLocation(id: string) {
    const indexOfCurrent = this._housingLocations().findIndex(
      (location) => location.id === Number(id)
    );

    if (indexOfCurrent === -1) {
      return indexOfCurrent;
    }

    // get the previous index and if it is zero, wrap to the last index
    let nextIndex = indexOfCurrent + 1;
    if (nextIndex === this._housingLocations().length) {
      nextIndex = 0;
    }

    return String(nextIndex);
  }

  createNewLocation(locationInfo: HousingLocationInfo) {
    const newLocation: HousingLocationInfoVM = {
      ...locationInfo,
      id: this.housingLocations().length,
      selected: false,
    };
    this._housingLocations.update((locations) => [...locations, newLocation]);
  }
}
