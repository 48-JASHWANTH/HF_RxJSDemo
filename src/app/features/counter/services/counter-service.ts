import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CounterService {
  private countSubject = new BehaviorSubject<number>(0);
  private count$ = this.countSubject.asObservable();

  getCount(){
    return this.count$;
  }

  increment(){
    this.countSubject.next(this.countSubject.value + 1);
  }

  decrement(){
    this.countSubject.next(this.countSubject.value - 1);
  }
}