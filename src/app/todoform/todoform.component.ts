import { Component } from '@angular/core';

@Component({
  selector: 'app-todoform',
  templateUrl: './todoform.component.html',
  styleUrls: ['./todoform.component.css']
})
export class TodoformComponent {

  task: string = ''; // Two-way bound to input
  tasks: string[] = [];
  parent: string[] = ['Buy groceries', 'Finish Angular project', 'Go for a walk'];
  child:any;

  addTask(){
    if(this.task.trim( )!==''){
      this.tasks.push(this.task)
      this.task=''
    }
  }

 deleteTask(index:number){
  this.tasks.splice(index,1)
 }
 recieve(data:any){
  this.child=data

 }

}
