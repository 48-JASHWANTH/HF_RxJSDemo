import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ShowCount } from "./features/counter/components/show-count/show-count";
import { Increment } from "./features/counter/components/increment/increment";
import { Decrement } from "./features/counter/components/decrement/decrement";
import { ShowNames } from "./features/names/components/show-names/show-names";

@Component({
  selector: 'app-root',
  imports: [ShowCount, Increment, Decrement, ShowNames],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // protected readonly title = signal('rxjsDemo');
}
