import { Component, inject, signal, WritableSignal } from '@angular/core';
import { ReactiveFormsModule, FormControl } from '@angular/forms';

@Component({
  selector: 'app-add-home-location',
  imports: [ReactiveFormsModule],
  templateUrl: './add-home-location.component.html',
  styleUrl: './add-home-location.component.css',
})
export class AddHomeLocationComponent {
  name = new FormControl('');

  onUpdate() {
    this.name.setValue('John');
  }
}
