import { Component, OnInit,Input, Output ,EventEmitter} from '@angular/core';
import { SubService } from '../sub.service';


@Component({
  selector: 'app-sub',
  templateUrl: './sub.component.html',
  styleUrls: ['./sub.component.css']
})
export class SubComponent implements OnInit {
  currentMess:any;
  @Input() taskList: string[] = []; // receives from parent

  @Output () notify:EventEmitter<any>= new EventEmitter<any>();

  constructor(private subService: SubService) {}
    ngOnInit(): void {
        this.subService.searchSubject.subscribe(d=>{
          this.currentMess=d;

        })
      
    }
    sendMessage(data:any){
      this.subService.sendNotification(data.value)
      this.currentMess= data;

    }

    passDate(){
      this.notify.emit("this is child component")
    }
}
