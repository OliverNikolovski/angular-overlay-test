import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  ElementRef,
  inject,
  viewChild
} from '@angular/core';
import {Overlay, OverlayContainer} from '@angular/cdk/overlay';
import {CdkPortal, ComponentPortal, PortalModule} from '@angular/cdk/portal';
import {Foo} from './test3/test3';
import {ScopedOverlayContainer} from '../scoped-overlay-container';
import {TEST_TOKEN} from '../tokens';
import {TestService} from '../services/test';

@Component({
  selector: 'test-2',
  imports: [
    PortalModule
  ],
  template: `
    <button (click)="open()">Open</button>
    <h1 *cdkPortal>boom</h1>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: OverlayContainer,
      useClass: ScopedOverlayContainer
    },
    Overlay
  ]
})
export class Test2 implements AfterViewInit {
  overlay = inject(Overlay);
  document = inject(DOCUMENT);
  elementRef = inject(ElementRef);
  testService = inject(TestService);

  portal = viewChild.required<CdkPortal>(CdkPortal);

  constructor() {
    // this.document.
  }

  ngAfterViewInit() {
    const host = this.document.createElement('div');
    host.id = 'my-overlay-host';
    (this.elementRef.nativeElement as HTMLElement).appendChild(host);
  }

  open() {
    const overlayRef = this.overlay.create({
      positionStrategy: this.overlay.position().global().centerHorizontally().centerVertically(),
      hasBackdrop: true
    });
    overlayRef.attach(new ComponentPortal(Foo));
    overlayRef.backdropClick().subscribe(() => {
      console.log('backdrop clicked');
      overlayRef.detach();
    })
  }

}
