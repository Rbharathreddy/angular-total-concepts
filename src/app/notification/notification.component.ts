import { Component, OnInit } from '@angular/core';
import { SubService } from '../sub.service';

@Component({
  selector: 'app-notification',
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.css']
})
export class NotificationComponent implements OnInit {

  notificationMessage: string | undefined;

  constructor(private subService: SubService) {}

  ngOnInit(): void {
    // ✅ Subscribe to the observable returned from getNotification()
    this.subService.searchSubject.subscribe(d => {
      this.notificationMessage = d;     
      
    });
  }
}
