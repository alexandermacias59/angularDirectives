import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgClass, NgStyle } from '@angular/common';
import { SuperButton } from './directives/super-button/super-button';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, NgClass, NgStyle, SuperButton],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  
  firstNumber = 0;
  secondNumber = 0;

  result = 0;
  isResultEven = true;

  fontSize = 16;
  isBold = false;
  pStyle = {
    'font-size': '16px',
    'font-weight': 'normal'
  }

  

  classes = {
    'btn-color': false,
    'blue-font': false,
    'medium-font': false,
    'btn-padding': false
  };


  calculate() {
  this.result = this.firstNumber + this.secondNumber;
  if (this.result % 2 === 0) {
    this.isResultEven = true;
  } else {
    this.isResultEven = false;
  }
}

increasePadding() {
  this.classes['btn-padding'] = !this.classes['btn-padding'];
}
activateBlueFont() {
  this.classes['blue-font'] = !this.classes['blue-font'];
}
activateMediumFont() {
  this.classes['medium-font'] = !this.classes['medium-font'];
}
activateColor() {
  this.classes['btn-color'] = !this.classes['btn-color'];
}


increaseFont() {
this.fontSize += 2;
this.pStyle['font-size'] = this.fontSize + 'px';
}
decreaseFont() {
this.fontSize -= 2;
this.pStyle['font-size'] = this.fontSize + 'px';
}
toggleBold() {
this.isBold = !this.isBold;
this.pStyle['font-weight'] = this.isBold ? 'bold' : 'normal';
}
}
