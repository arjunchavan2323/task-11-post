import { Component, OnInit } from '@angular/core';
import { ipost } from '../../model/post';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {
  editpost!:ipost
postArr:Array<ipost>=[
  {
    "userId": 1,
    "id": 1,
    "title": "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
    "body": "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"
  },
  {
    "userId": 1,
    "id": 2,
    "title": "qui est esse",
    "body": "est rerum tempore vitae\nsequi sint nihil reprehenderit dolor beatae ea dolores neque\nfugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis\nqui aperiam non debitis possimus qui neque nisi nulla"
  },
  {
    "userId": 1,
    "id": 3,
    "title": "ea molestias quasi exercitationem repellat qui ipsa sit aut",
    "body": "et iusto sed quo iure\nvoluptatem occaecati omnis eligendi aut ad\nvoluptatem doloribus vel accusantium quis pariatur\nmolestiae porro eius odio et labore et velit aut"
  }
]
  constructor(private _snackbar : SnackbarService) { }

  ngOnInit(): void {
  }

  onpostadd(addpost:ipost){
    this.postArr.push(addpost)
    this._snackbar.opensnackbar(`Post is added ${addpost.title}  successfully `)
  }


  onremoved(idpos:number){
    let getindex=this.postArr.findIndex(post => (post.id===idpos))
    let removed=this.postArr.splice(getindex, 1)
    this._snackbar.opensnackbar(`Post is Removed ${removed[0].id}  successfully `)

  }

  oneditbtn(postedit:ipost){
this.editpost=postedit
  }

  onupdate(update:ipost){
    let getindex=this.postArr.findIndex(post => (post.id===update.id))
    this.postArr[getindex]=update
    this._snackbar.opensnackbar(`Post Update ${update.title} is successfully `)

  }

}
