import { Component, Input, OnInit } from '@angular/core';
import { IPost } from 'src/app/model/post';
import { PostService } from 'src/app/service/post.service';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {
   editObj!:IPost

  @Input() getEdit!:Array<IPost> 
PostArr:Array<IPost>= [
  {
    id: '111',
    title: 'Angular',
    content: 'Angular is a powerful TypeScript-based framework used to build dynamic and scalable web applications.'
  },
  {
    id: '112',
    title: 'Express JS',
    content: 'Express JS is a lightweight web framework for Node JS that helps create APIs and web applications efficiently.'
  },
  {
    id: '113',
    title: 'React',
    content: 'React is a popular JavaScript library used for building interactive user interfaces and single-page applications.'
  },
  {
    id: '114',
    title: 'MongoDB',
    content: 'MongoDB is a NoSQL database that stores data in flexible JSON-like documents for better scalability.'
  },
  {
    id: '115',
    title: 'Node Js',
    content: 'Node JS is a JavaScript runtime environment that allows developers to build fast server-side applications.'
  }
];
  constructor(
    private _snackbar:PostService
  ) { }

  ngOnInit(): void {
  }

  getAddPost(post:IPost){
    this.PostArr.push(post)
    this._snackbar.opensnackbar(`The Post ${post.title} is Added Successfully!!!`)
  }
  
  getRemovePost(removePost:string){
    let get_index=this.PostArr.findIndex(t=>t.id===removePost)
  let remove=  this.PostArr.splice(get_index,1)
    this._snackbar.opensnackbar(`The Post ${remove[0].title} is removed Successfully!!!`)
  }

  getEditPost(post:IPost){
     this.editObj=post
  }

  onUpdatef(update:IPost){
    let get_index=this.PostArr.findIndex(t=>t.id===update.id)
    this.PostArr[get_index]=update
  }
}
