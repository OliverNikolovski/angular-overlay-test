import {Directive, effect, inject, input, TemplateRef, ViewContainerRef} from '@angular/core';

@Directive({
  selector: '[unless]'
})
export class Unless {
  templateRef = inject(TemplateRef);
  vcr = inject(ViewContainerRef);

  unless = input.required<boolean>();

  constructor() {
    effect(() => {
      if (this.unless()) {
        this.vcr.clear();
      } else {
        this.vcr.createEmbeddedView(this.templateRef);
      }
    });
  }
}
