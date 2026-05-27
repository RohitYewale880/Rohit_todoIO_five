import { Component, OnInit } from '@angular/core';
import { Itodo } from 'src/app/modals/todo';
import { SnakbarService } from 'src/app/services/snakbar.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {

  todoarr! : Array<Itodo>
  edittodoOBJ! : Itodo
  constructor(
    private snakbar : SnakbarService
  ) { }

  ngOnInit(): void {
    if(localStorage.getItem('todoArr')){
      this.todoarr = JSON.parse(localStorage.getItem('todoArr') || '[]')
    }else{
      this.todoarr = []
    }
  }

  onchecked(todo : Itodo){
    let getindex = this.todoarr.findIndex((ele) => ele.todoId === todo.todoId)
    this.todoarr[getindex] = todo
    localStorage.setItem('todoArr', JSON.stringify(this.todoarr))
  }

  Addtodo(todo:Itodo){
    this.todoarr.push(todo)
    this.snakbar.opensnakbar(`The todo item with id ${todo.todoId} is Added successfully!!!`)
    localStorage.setItem('todoArr', JSON.stringify(this.todoarr))
  }

  onremove(id : number){
    let getindex = this.todoarr.findIndex((ele) => ele.todoId === id)
    let todo = this.todoarr.splice(getindex, 1)
    this.snakbar.opensnakbar(`The todo item with id ${todo[0].todoId} is Remove successfully!!!`)
    localStorage.setItem('todoArr', JSON.stringify(this.todoarr))
  }

  getremovetodo(todo:Itodo){
    this.edittodoOBJ = todo
  }

  updatetodo(todo:Itodo){
    let getindex = this.todoarr.findIndex((ele) => ele.todoId === todo.todoId)
    this.todoarr[getindex] = todo
    this.snakbar.opensnakbar(`The todo item with id ${todo.todoId} is Updated successfully!!!`)
    localStorage.setItem('todoArr', JSON.stringify(this.todoarr))
  }
}
