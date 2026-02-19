import { Directive, ElementRef, inject } from '@angular/core';

@Directive({
  selector: '[appNotificationNumber]',
})
export class NotificationNumber {

  el = inject(ElementRef);
  constructor() { 
    this.el.nativeElement.style.after = 'content: "5"';
  }
}
  