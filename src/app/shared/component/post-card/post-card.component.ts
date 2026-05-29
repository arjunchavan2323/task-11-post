import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ipost } from '../../model/post';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {
@Input()getpost!:Array<ipost>
@Output()emitpostremove:EventEmitter<number>=new EventEmitter<number>()
@Output()emitpostedit:EventEmitter<ipost>=new EventEmitter<ipost>()

  constructor(private _matdailog : MatDialog) { }

  ngOnInit(): void {
  }


  trackbypost(index:number, post:ipost){
    return post.id
  }

  ondeletepost(id:number){

  let config=new MatDialogConfig()
  config.disableClose=true
  config.width='400px'
  config.data=`Are you delete data form data base`
  let matref=this._matdailog.open(GetconfirmComponent, config)
  matref.afterClosed()
  .subscribe((isconfirm) => {
    if(isconfirm){
  this.emitpostremove.emit(id)
    }
  })
  }

  onedit(post:ipost){
this.emitpostedit.emit(post)
  }

}
