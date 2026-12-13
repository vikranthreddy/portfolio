import { Component, signal } from '@angular/core';
import { LAYERS, REPO_URL, Service } from './system-map.data';

@Component({
  selector: 'app-system-map',
  templateUrl: './system-map.component.html',
  styleUrl: './system-map.component.scss'
})
export class SystemMapComponent {
  readonly layers = LAYERS;
  readonly repo = REPO_URL;
  readonly selected = signal<Service>(LAYERS[0].services[0]);
}
