import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  constructor(
    private _matsnackbar:MatSnackBar
  ) { }

  opensnackbar(msg:string){
    this._matsnackbar.open(msg,"Close",{
      duration:1000,
      horizontalPosition:'center',
      verticalPosition:'top'
    })
  }
}
