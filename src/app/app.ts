import {Component, model, ModelSignal, signal} from '@angular/core';
import {RouterOutlet} from '@angular/router';

//fortawesome/angular-fontawesome
import {FontAwesomeModule} from '@fortawesome/angular-fontawesome'; //fa-icon
import {faCoffee} from '@fortawesome/free-solid-svg-icons';
import {IconProp} from '@fortawesome/fontawesome-svg-core';

//ngx-bootstrap
import {TooltipModule} from 'ngx-bootstrap/tooltip';
import {AccordionModule} from 'ngx-bootstrap/accordion';

//animation
import {afterNextRender, Injector} from '@angular/core';
import {ViewportScroller} from '@angular/common';

//CDK
import {CdkDrag} from '@angular/cdk/drag-drop';
import {ClipboardModule} from '@angular/cdk/clipboard';

//Angular Material
import {MatSlideToggle} from '@angular/material/slide-toggle';

//Ng-bootstrap
import {NgbRating} from '@ng-bootstrap/ng-bootstrap';
import {MatIcon} from '@angular/material/icon';
import {MatButton} from '@angular/material/button';

@Component({
  imports: [
    RouterOutlet,

    FontAwesomeModule,

    TooltipModule,
    AccordionModule,

    CdkDrag,
    ClipboardModule,

    MatSlideToggle,

    NgbRating,

    MatIcon,
    MatButton
  ],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
  standalone: true, //added after install
})
export class App {
  protected readonly title = signal('angular22-gtfoto');
  protected readonly rating = signal(3);

  // TODO: WebStorm incorrectly expects a ModelSignal instead of an IconProp.
  // This workaround should be removed once the IDE issue is fixed
  faCoffee: ModelSignal<any> = model<IconProp | undefined>(faCoffee);

  // Angular 22 has built-in animation support (animate.enter / animate.leave).
  // The @angular/animations package is no longer required.

  // Controls the visibility of the animated box (initially hidden).
  protected readonly visible = signal(false);

  constructor(
    // Angular's built-in scrolling service.
    private readonly scroller: ViewportScroller,
    // Provides the injection context for afterNextRender().
    private readonly injector: Injector
  ) {
  }

  // Toggles the visibility of the box.
  protected toggle(): void {
    this.visible.update(value => !value);

    // Scroll only when the box becomes visible.
    if (this.visible()) {

      // Wait until Angular has rendered the box in the DOM.
      afterNextRender(() => {
        this.scrollToBox();

        // Explicitly provide the injection context because
        // afterNextRender() is called outside the constructor.
      }, {injector: this.injector});
    }
  }

  protected scrollToBox(): void {
    this.scroller.scrollToAnchor('animated-box', {
      behavior: 'smooth'
    });
  }
}
