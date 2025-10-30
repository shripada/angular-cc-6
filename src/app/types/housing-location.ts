export interface HousingLocationInfo {
  id: number; // Not applicable for user
  name: string; // is a simple text input
  city: string; // this can be a select input field with pre populated list of cities
  state: string; // simple text input
  photo: string; // input with type file, but for now, we go with string
  availableUnits: number; // input string
  wifi: boolean; // check
  laundry: boolean; // checkbox
  isPremium: boolean; // radio
}
