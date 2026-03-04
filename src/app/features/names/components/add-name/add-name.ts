import { Component, inject } from '@angular/core';
import { NameService } from '../../services/name-service';
import { NgModel } from '@angular/forms';

@Component({
  selector: 'app-add-name',
  imports: [],
  templateUrl: './add-name.html',
  styleUrl: './add-name.css',
})
export class AddName {
  private nameService:NameService = inject(NameService);

  // addName(){
  //   this.nameService.addName()
  // }
}
