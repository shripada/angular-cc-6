import { Component, signal, WritableSignal } from '@angular/core';

@Component({
  selector: 'app-add-home-location',
  imports: [],
  templateUrl: './add-home-location.component.html',
  styleUrl: './add-home-location.component.css',
})
export class AddHomeLocationComponent {
  readonly isOpen: WritableSignal<boolean> = signal(true);

  onClose() {
    this.isOpen.set(false);
  }
}
