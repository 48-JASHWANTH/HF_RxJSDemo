import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { NameService } from '../../services/name-service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-show-names',
  imports: [],
  templateUrl: './show-names.html',
  styleUrl: './show-names.css',
})
export class ShowNames implements OnInit, OnDestroy{
  private nameService:NameService = inject(NameService);
  private subscription!:Subscription;
  public arrNames!:string[];

  ngOnInit(): void {
      this.subscription = this.nameService.getNames().subscribe((arr) => this.arrNames = arr)
  }

  ngOnDestroy(): void {
      this.subscription.unsubscribe();
  }
}
