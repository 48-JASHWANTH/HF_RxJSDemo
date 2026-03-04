import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { CounterService } from '../../services/counter-service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-show-count',
  imports: [],
  templateUrl: './show-count.html',
  styleUrl: './show-count.css',
})
export class ShowCount implements OnInit, OnDestroy{
  private countService:CounterService = inject(CounterService);
  public count!:number;
  private subscription!:Subscription;

  ngOnInit(): void{
    this.subscription = this.countService.getCount().subscribe((count) => this.count = count)
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
