import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { IPost } from 'src/app/model/post';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit,OnChanges {
@Input() getEdit!:IPost

isInEditMode:boolean=false
@Input() getpost!:Array<IPost>
@ViewChild('cardform') cardform!:NgForm
@Output() emitAddPost:EventEmitter<IPost>=new EventEmitter<IPost>()
@Output() emitUpdatePost:EventEmitter<IPost>=new EventEmitter<IPost>()
  constructor() { }
  ngOnChanges(changes: SimpleChanges): void {
    if(changes['getEdit'].currentValue){
      this.cardform.form.patchValue(this.getEdit)
      this.isInEditMode=true
    }
  }

  ngOnInit(): void {
  }
  onsubmit(){
    if(this.cardform.valid){
      let New_post={
        ...this.cardform.value,
        Id:Date.now().toString()
      }
      this.emitAddPost.emit(New_post)
      this.cardform.reset()
    }
  }

  OnUpadetPost(){
    if(this.cardform.valid){
      let Upd_Obj:IPost={
        ...this.cardform.value,
        id:this.getEdit.id
      }
        this.emitUpdatePost.emit(Upd_Obj)
        this.cardform.reset()
        this.isInEditMode=false
    }
  }
}

