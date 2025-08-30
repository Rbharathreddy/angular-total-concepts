import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { UsersService } from '../services/users.service'; // Adjust path

@Component({
  selector: 'app-rxjss',
  templateUrl: './rxjss.component.html',
  styleUrls: ['./rxjss.component.css']
})
export class RxjssComponent implements OnInit, OnDestroy {
  messages: string[] = [];
  mySubscription!: Subscription; // ✅ Solves the initializer error
  users: any[] = [];

  constructor(private usersService: UsersService) {}

  ngOnInit() {
    this.mySubscription = this.usersService.getUserData().subscribe({
     next: (data: any[]) => {
        console.log('✔️ User data:', data);
        this.users = data; // ✅ Assign API response to the `users` array
      },
      error: (err: any) => {
        console.error('❌ Error fetching users:', err);
      },
      complete: () => {
        console.log('✅ Observable completed from service');
      }
    });
  }

  ngOnDestroy(): void {
    if (this.mySubscription) {
      this.mySubscription.unsubscribe();
    }
  }
}
