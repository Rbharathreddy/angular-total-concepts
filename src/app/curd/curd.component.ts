import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { mergeMap, from } from 'rxjs'



@Component({
  selector: 'app-curd',
  templateUrl: './curd.component.html',
  styleUrls: ['./curd.component.css']
})
export class CurdComponent implements OnInit {
  users: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any[]>('https://jsonplaceholder.typicode.com/users').pipe(
      mergeMap(users => {
        this.users = users.map(u => ({ ...u, orders: [] }));

        return from(users).pipe(
          mergeMap(user =>
            this.http.get<any[]>(`https://jsonplaceholder.typicode.com/users/${user.id}/posts`).pipe(
              mergeMap(posts => {
                const u = this.users.find(x => x.id === user.id);
                if (u) u.orders = posts;
                return [];
              })
            )
          )
        );
      })
    ).subscribe();
  }
}
