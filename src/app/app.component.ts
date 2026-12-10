
import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular';

import { addIcons } from 'ionicons';
import {
  barbellOutline,
  settingsOutline,
  heart,
  heartOutline
} from 'ionicons/icons';

import { SettingsService } from './services/settings';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent {

  constructor(private settingsService: SettingsService) {
    addIcons({
      barbellOutline,
      settingsOutline,
      heart,
      heartOutline
    });
  }

}
