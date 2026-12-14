import {Component, model, ModelSignal, signal} from '@angular/core';
import {RouterOutlet} from '@angular/router';

import {FontAwesomeModule} from '@fortawesome/angular-fontawesome';
import {faCoffee} from '@fortawesome/free-solid-svg-icons';
import {IconProp} from '@fortawesome/fontawesome-svg-core';

@Component({
  imports: [RouterOutlet, FontAwesomeModule],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
  standalone: true, //added after install
})
export class App {
  protected readonly title = signal('angular22-gtfoto');


  // TODO: WebStorm incorrectly expects a ModelSignal instead of an IconProp.
  // This workaround should be removed once the IDE issue is fixed
  faCoffee: ModelSignal<any> = model<IconProp | undefined>(faCoffee);
}
