//import { Component } from '@angular/core';
import {Component, ElementRef, model, ModelSignal, signal, viewChild} from '@angular/core';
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

// Angular Material + Material Icons
import {MatIcon} from '@angular/material/icon';
import {MatButton} from '@angular/material/button';

//Ngx-editor
import {Editor, NgxEditorComponent, NgxEditorMenuComponent, Toolbar} from 'ngx-editor';
import {FormsModule} from '@angular/forms';

//Google Maps
import {importLibrary, setOptions} from '@googlemaps/js-api-loader';

//Calendar
import {FullCalendarModule, CalendarOptions} from '@fullcalendar/angular';

import dayGridPlugin from '@fullcalendar/angular/daygrid';
import timeGridPlugin from '@fullcalendar/angular/timegrid';
import interactionPlugin from '@fullcalendar/angular/interaction';
import themePlugin from '@fullcalendar/angular/themes/monarch';

// Fancybox
import {Fancybox} from '@fancyapps/ui/dist/fancybox/';

// NGX permission
import {inject} from '@angular/core';
import {
  NgxPermissionsModule,
  NgxPermissionsService,
  NgxRolesService
} from 'ngx-permissions';

// NGX image cropper
import {
  ImageCropperComponent,
  ImageCroppedEvent,
  ImageTransform
} from 'ngx-image-cropper';

import {DomSanitizer, SafeUrl} from '@angular/platform-browser';


@Component({
  imports: [
    RouterOutlet,

    FontAwesomeModule,

    //Ngx-bootstrap
    TooltipModule,
    AccordionModule,

    //CDK
    CdkDrag,
    ClipboardModule,

    //Angular Material
    MatSlideToggle,

    //Ng-bootstrap
    NgbRating,

    // Angular Material + Material Icons
    MatIcon,
    MatButton,

    //Ngx-editor
    FormsModule,
    NgxEditorMenuComponent,
    NgxEditorComponent,

    //Calendar
    FullCalendarModule,

    // NGX permission
    NgxPermissionsModule,

    // NGX image cropper
    ImageCropperComponent,
  ],
  selector: 'app-test',
  styleUrl: './test.scss',
  templateUrl: './test.html',
})
export class Test {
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
    // Initialize Google Maps and Fancybox after Angular renders the DOM.
    afterNextRender(() => {
      // Google Maps
      void this.initMap();

      // Fancybox
      Fancybox.bind('[data-fancybox="photo-gallery"]', {
        Carousel: {
          Thumbs: {
            /*
            // Right-side thumbnail panel.
            // Requires the corresponding CSS in styles.scss.
            type: 'scrollable',
            showOnStart: false
            */
            type: 'classic',
            showOnStart: true
          },
          Toolbar: {
            display: {
              left: ['counter'],
              middle: [],
              right: ['zoomIn', 'zoomOut', 'thumbs', 'close']
            }
          }
        }
      });
    });
  }

  // Built-in animation ----------------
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

  //Text Editor -----------------------------------
  protected editor!: Editor;
  protected html: string = '<p>Hello Angular 22!</p>';
  protected toolbar: Toolbar = [
    ['bold', 'italic'],
    ['underline', 'strike'],
    ['code', 'blockquote'],
    ['ordered_list', 'bullet_list'],
    [{heading: ['h1', 'h2', 'h3', 'h4']}],
    ['link', 'image'],
    ['text_color', 'background_color'],
    ['align_left', 'align_center', 'align_right'],
    ['undo', 'redo']
  ];

  // Initialize the editor.
  ngOnInit(): void {
    this.editor = new Editor();

    // NGX permission
    // Load user permissions.
    this.permissionsService.loadPermissions([
      'VIEW_PHOTO',
      'EDIT_PHOTO',
      'DELETE_PHOTO'
    ]);

    // Define user roles.
    this.rolesService.addRole('ADMIN', [
      'VIEW_PHOTO',
      'EDIT_PHOTO',
      'DELETE_PHOTO'
    ]);
  }

  // Clean up resources when the component is destroyed.
  ngOnDestroy(): void {
    this.editor.destroy();

    // Clean up Fancybox event listeners.
    Fancybox.unbind('[data-fancybox="photo-gallery"]');
  }

  // Get the generated HTML content.
  protected save(): void {
    console.log(this.html);
  }

  //Google Maps -------------------------------------
  private readonly mapContainer =
    viewChild.required<ElementRef<HTMLDivElement>>('mapContainer');

  private async initMap(): Promise<void> {

    // Configure the Google Maps API.
    setOptions({
      key: 'AIzaSyAOW6vEOd0ETEtbQOOuDibTQ2V0-6TT58w',
      v: 'weekly',
      language: 'hu',
      region: 'HU'
    });

    // Load the required Google Maps libraries.
    const {Map} = await importLibrary('maps');
    const {AdvancedMarkerElement} = await importLibrary('marker');

    // Set the coordinates of Győr.
    const position = {
      lat: 47.6875,
      lng: 17.6504
    };

    // Create the map.
    const map = new Map(this.mapContainer().nativeElement, {
      center: position,
      zoom: 14,
      mapId: 'DEMO_MAP_ID'
    });

    // Add a marker to the map.
    new AdvancedMarkerElement({
      map: map,
      position: position,
      title: 'Győr'
    });

  }

  // Calendar ---------------------------------
  // FullCalendar configuration.
  protected calendarOptions: CalendarOptions = {
    plugins: [
      dayGridPlugin,
      timeGridPlugin,
      interactionPlugin,
      themePlugin
    ],

    initialView: 'dayGridMonth',
    initialDate: '2026-12-20',

    firstDay: 1,
    weekends: true,
    editable: true,
    selectable: true,
    height: 650,

    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'dayGridMonth,timeGridWeek,timeGridDay'
    },

    // Calendar events.
    events: [
      {
        title: 'Meeting',
        start: '2026-12-21T10:00:00',
        color: '#0d6efd'
      },
      {
        title: 'Christmas',
        start: '2026-12-25',
        color: '#198754'
      },
      {
        title: 'Holiday',
        start: '2026-12-28',
        end: '2026-12-31',
        color: '#dc3545'
      }
    ],

    // Called when a date is clicked.
    dateClick: (info) => {
      console.log('Selected date:', info.dateStr);
    },

    // Called when an event is clicked.
    eventClick: (info) => {
      alert(info.event.title);
    },

    // Called when an event is moved.
    eventDrop: (info) => {
      console.log('New date:', info.event.start);
    }
  };

  // Fancybox -----------------
  protected readonly photos = [
    {id: 1, src: 'https://lipsum.app/id/1/1600x1200', title: 'Photo 1'},
    {id: 2, src: 'images/IMG_20261015_153455.jpg', title: 'Photo 2'}
  ];

  // NGX permission -------------------
  private readonly permissionsService = inject(NgxPermissionsService);
  private readonly rolesService = inject(NgxRolesService);

  // NGX image cropper -----------
  private readonly sanitizer = inject(DomSanitizer);

  protected readonly imageChangedEvent = signal<Event | null>(null);
  protected readonly croppedImage = signal<SafeUrl | null>(null);
  protected readonly transform = signal<ImageTransform>({});
  protected readonly canvasRotation = signal(0);

  protected fileChangeEvent(event: Event): void {
    this.imageChangedEvent.set(event);
    this.croppedImage.set(null);
    this.transform.set({});
    this.canvasRotation.set(0);
  }

  protected imageCropped(event: ImageCroppedEvent): void {
    if (event.objectUrl) {
      this.croppedImage.set(
        this.sanitizer.bypassSecurityTrustUrl(event.objectUrl)
      );
    }
  }

  protected rotateLeft(): void {
    this.canvasRotation.update(value => value - 1);
  }

  protected rotateRight(): void {
    this.canvasRotation.update(value => value + 1);
  }

  protected zoomIn(): void {
    this.transform.update(value => ({
      ...value,
      scale: (value.scale ?? 1) + 0.1
    }));
  }

  protected zoomOut(): void {
    this.transform.update(value => ({
      ...value,
      scale: Math.max(0.1, (value.scale ?? 1) - 0.1)
    }));
  }

  protected resetImage(): void {
    this.transform.set({});
    this.canvasRotation.set(0);
  }
}
