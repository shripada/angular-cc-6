import {
  Component,
  computed,
  DestroyRef,
  inject,
  Signal,
  signal,
  WritableSignal,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HousingLocationService } from '../services/housing-location.service';
import { Subscription } from 'rxjs';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-housing-location-detail',
  imports: [],
  templateUrl: './housing-location-detail.component.html',
  styleUrl: './housing-location-detail.component.css',
})
export class HousingLocationDetailComponent {
  housingService = inject(HousingLocationService);
  // We should be able to read the route param which is nothing but the id.
  private readonly paramsSignal: Signal<any> | null = null;
  private readonly id = computed(() =>
    this.paramsSignal ? this.paramsSignal()['id'] ?? '' : ''
  );

  readonly locationInfo = computed(() => {
    return this.housingService.locationWithId(this.id() ?? '');
  });
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  routeSubscription: Subscription | null = null;

  constructor() {
    // this.id.set(this.route.snapshot.paramMap.get('id'));
    // const snapshot = this.route.snapshot;
    // console.log({
    //   url: snapshot.url, // https://www.angular.dev
    //   // Route parameters object: {id: '123'}
    //   params: snapshot.params,
    //   // Query parameters object: {role: 'admin', status: 'active'}
    //   queryParams: snapshot.queryParams, // Query parameters
    // });
    // this.routeSubscription = this.route.params.subscribe((value) => {
    //   console.log('subscriber of router getting called!');
    //   const id = value['id'] ?? '';
    //   this.id.set(id);
    // });

    // inject(DestroyRef).onDestroy(() => {
    //   console.log('UserProfile destruction');
    //   this.routeSubscription?.unsubscribe();
    // });

    this.paramsSignal = toSignal(this.route.params);
  }

  goPrevious() {
    const indexOfPreviousLocation = this.housingService.idOfPreviousLocation(
      this.id() ?? ''
    );
    // Dynamically tell the router to route to /home/locations/<indexOfPreviousLocation>
    this.router.navigate(['home', indexOfPreviousLocation]);
    //this.id.set(this.route.snapshot.paramMap.get('id'));
  }

  goNext() {
    const indexOfNextLocation = this.housingService.idOfNextLocation(
      this.id() ?? ''
    );
    // Dynamically tell the router to route to /home/locations/<indexOfPreviousLocation>
    this.router.navigate(['home', indexOfNextLocation]);
    //this.id.set(this.route.snapshot.paramMap.get('id'));
  }

  ngOnInit() {
    console.log('ngOnInit');
  }

  ngOnChanges() {
    console.log('ngOnChanges');
  }

  ngDoCheck() {
    console.log('ngDoCheck');
  }

  ngAfterContentInit() {
    console.log('ngAfterContentInit');
  }

  ngAfterContentChecked() {
    console.log('ngAfterContentChecked');
  }

  ngAfterViewInit() {
    console.log('ngAfterViewInit');
  }

  ngAfterViewChecked() {
    console.log('ngAfterViewChecked');
  }

  ngOnDestroy() {
    console.log('ngOnDestroy');
  }
}
