import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class NameService {
  private namesSubject = new BehaviorSubject<string[]>(['Rahul','Sachin']);
  private names$ = this.namesSubject.asObservable();

  getNames(){
    return this.names$;
  }

  addName(name: string) {
    const temp = [...this.namesSubject.getValue()];
    temp.push(name);
    this.namesSubject.next(temp);
  }

  removeNameByIdx(index: number){
    var temp = [...this.namesSubject.getValue()];
    temp = temp.splice(index,1);
    this.namesSubject.next(temp);
  }
}
