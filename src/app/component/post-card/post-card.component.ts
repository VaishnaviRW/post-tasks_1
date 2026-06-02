import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { IPost } from 'src/app/model/post';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {
@Input() getpost!:Array<IPost>
isInEditMode:boolean=false
@Output() emitRemovePost:EventEmitter<string>=new EventEmitter<string>()
@Output() emitEditPost:EventEmitter<IPost>=new EventEmitter<IPost>()
  constructor(
    private _matDialog:MatDialog
  ) { }

  ngOnInit(): void {
  }

  OnRemove(removepost:string){
    let matConfig=new MatDialogConfig()
    matConfig.width='400px';
    matConfig.disableClose=true,
    matConfig.data=`Are you sure do you want to remove this post!!!`
    let newconfig=this._matDialog.open(GetConfirmComponent,matConfig)
    newconfig.afterClosed()
    .subscribe(isConfirmed=>{
      if(isConfirmed){
        this.emitRemovePost.emit(removepost)
      }
    })
  }

  OnEditPost(post:IPost){
      this.emitEditPost.emit(post)
  }
}
