import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  
  private apiUrl = 'https://jsonplaceholder.typicode.com/users';
  constructor(private http: HttpClient) {}

  // getAllUsers(): Observable<any> {
        // return [

    //   {id:101,name:'jphn',city:'hyde',salary:2,dob:new Date("05/10/2009")},
    //     { id: 102, name: 'Mark', city: 'Bangalore', salary: 3, dob: new Date('2008-03-15') },
    //         {id:101,name:'jphn',city:'hyde',salary:2,dob:new Date("05/10/2009")},
    //     { id: 102, name: 'Mark', city: 'Bangalore', salary: 3, dob: new Date('2008-03-15') }

    // ]

  //   return this.http.get("https://jsonplaceholder.typicode.com/users").pipe(
  //     catchError((error) => {
  //       console.error("Error occurred while fetching users:", error);
  //       return throwError(() => error); // RxJS 7+ syntax
  //     })
  //   );
  // }

  // getUser(id:number){
  //   return this.http.get("https://jsonplaceholder.typicode.com/users/"+id)
  //   console.log(id)
  // }
 /// handing and impleted to observales
  //  getUserData(): Observable<string> {
  //   return new Observable<string>((observer) => {
  //     observer.next('📦 Data 1 from service');
  //     setTimeout(() => observer.next('📦 Data 2 after 1 second'), 1000);
  //     setTimeout(() => observer.next('📦 Data 3 after 2 seconds'), 4000);
  //     setTimeout(() => observer.complete(), 6000); // Finish emitting
  //   });
  // }
  getUserData(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}

