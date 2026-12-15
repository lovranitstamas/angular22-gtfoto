import {Component, model, ModelSignal, signal} from '@angular/core';
import {RouterOutlet} from '@angular/router';

//fortawesome/angular-fontawesome
import {FontAwesomeModule} from '@fortawesome/angular-fontawesome'; //fa-icon
import {faCoffee} from '@fortawesome/free-solid-svg-icons';
import {IconProp} from '@fortawesome/fontawesome-svg-core';

//ngx-bootstrap
import {TooltipModule} from 'ngx-bootstrap/tooltip';
import {AccordionModule} from 'ngx-bootstrap/accordion';

@Component({
  imports: [
    RouterOutlet,

    FontAwesomeModule,

    TooltipModule,
    AccordionModule
  ],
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
