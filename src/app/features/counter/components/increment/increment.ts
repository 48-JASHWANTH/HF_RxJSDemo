import { Component, inject } from '@angular/core';
import { CounterService } from '../../services/counter-service';

@Component({
  selector: 'app-increment',
  imports: [],
  templateUrl: './increment.html',
  styleUrl: './increment.css',
})
export class Increment {
  private countService:CounterService = inject(CounterService);

  increment(){
    this.countService.increment();
  }
}
