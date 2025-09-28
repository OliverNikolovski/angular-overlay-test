import {ChangeDetectionStrategy, Component, effect, signal} from '@angular/core';
import {CdkConnectedOverlay, CdkOverlayOrigin} from '@angular/cdk/overlay';
import {NgIf} from '@angular/common';
import {Unless} from '../directives/unless';

@Component({
  selector: 'app-test',
  template: `
    <button #origin (click)="isOpen.set(!isOpen())" cdkOverlayOrigin>Open Test</button>
    <ng-template cdkConnectedOverlay [cdkConnectedOverlayOrigin]="origin" [cdkConnectedOverlayOpen]="isOpen()"
    (overlayOutsideClick)="isOpen.set(!isOpen())">
      <h1>Boom</h1>
    </ng-template>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CdkConnectedOverlay,
    CdkOverlayOrigin,
    Unless,
  ],
})
export class Test {
  isOpen = signal(false);

  constructor() {
    effect(() => {
      console.log('isOpen', this.isOpen())
    });
  }

}
