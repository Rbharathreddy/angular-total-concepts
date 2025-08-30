
import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SubService {
  public searchSubject = new Subject<string>();
  // public   searchSubject =new BehaviorSubject<string>('bharat')

  constructor() {}

  // step 1 - FIXED: added type for `data`
  sendNotification(data: string): void {
    this.searchSubject.next(data);
  }


}


