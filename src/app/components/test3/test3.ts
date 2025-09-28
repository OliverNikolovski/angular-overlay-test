import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component, effect, ElementRef,
  inject, signal,
  TemplateRef,
  viewChild,
  ViewContainerRef
} from '@angular/core';
import {
  BasePortalOutlet,
  CdkPortal,
  CdkPortalOutlet,
  ComponentPortal,
  DomPortal, DomPortalOutlet,
  Portal,
  PortalOutlet,
  TemplatePortal
} from '@angular/cdk/portal';

@Component({
  selector: 'app-test3',
  imports: [
    CdkPortalOutlet,
    CdkPortal
  ],
  templateUrl: './test3.html',
  styleUrl: './test3.scss'
})
export class Test3 implements AfterViewInit {
  vcr = inject(ViewContainerRef);
  templateRef = viewChild.required(CdkPortal, { read: TemplateRef });
  domElement = viewChild.required<ElementRef<HTMLElement>>('domElement');

  selectedPortal = signal<Portal<unknown> | undefined>(undefined);
  componentPortal?: ComponentPortal<unknown>;
  templatePortal?: TemplatePortal<unknown>;
  domPortal?: DomPortal<unknown>;

  constructor() {

  }

  ngAfterViewInit() {
    this.componentPortal = new ComponentPortal(Foo);
    this.templatePortal = new TemplatePortal(this.templateRef(), this.vcr);
    this.domPortal = new DomPortal(this.domElement());
  }
}

@Component({
  selector: 'foo',
  template: 'Foo Component',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Foo {

}
