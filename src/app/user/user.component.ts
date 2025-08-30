import { Component,  OnInit } from '@angular/core';
import { UsersService } from '../services/users.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent implements OnInit{
  // user: any[]=[];
  users:any;
  errMessage:string='LOading'

  constructor( private route:ActivatedRoute, private userSerives:UsersService){


  }
  // /any intistalization of ngonit
  ngOnInit(): void {
    // this.users=this.userSerives.getAllUsers()
//    this.userSerives.getAllUsers().subscribe((response:any) => {
//     this.users = response; // not response
// },(err)=> this.errMessage="some api issu and aplli call useees");
    debugger
  // let id = this.route.snapshot.params['id'];
  // this.userSerives.getUser(id).subscribe(u=>{
  //   console.log(u);
    // this.user=u
  // })
     console.log(this.route)

  }
  
}
