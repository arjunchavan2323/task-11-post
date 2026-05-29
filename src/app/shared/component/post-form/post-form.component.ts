import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ipost } from '../../model/post';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit, OnChanges {
  @Input()geteditpos!:ipost
@ViewChild('postform') postform!:NgForm
IsineditMode:boolean=false
@Output()emitaddpost :EventEmitter<ipost>=new EventEmitter<ipost>()
@Output()emitupdate :EventEmitter<ipost>=new EventEmitter<ipost>()

  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['geteditpos'].currentValue){
      this.IsineditMode=true
      this.postform.form.patchValue(this.geteditpos)
    }
  }


  onsubmit(){
   if(this.postform.valid){
    let new_post:ipost={
      ...this.postform.value,
      id:Date.now()
    }
    this.emitaddpost.emit(new_post)
    this.postform.reset()
   }
  }

  onupdate(){
    if(this.postform.valid){
      let new_post:ipost={
        ...this.postform.value,
        id:this.geteditpos.id
      }
this.emitupdate.emit(new_post)
this.IsineditMode=false
this.postform.reset()
    }
  }

}
