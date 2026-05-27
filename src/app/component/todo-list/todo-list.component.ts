import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Itodo } from 'src/app/modals/todo';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  @Input() tododata! : Array<Itodo>
  @Output() emitremoveid : EventEmitter<number> = new EventEmitter<number>()
  @Output() emiteditobj : EventEmitter<Itodo> = new EventEmitter<Itodo>()
  @Output() emitcheckedobj : EventEmitter<Itodo> = new EventEmitter<Itodo>()
  constructor(
    private matdilog : MatDialog
  ) { }

  ngOnInit(): void {
  }

  trackbyfun(index : number, item :Itodo){
    return item.todoId
  }

  onchecked(eve : any, todo:Itodo){
    todo.isConfirm = eve.checked
    this.emitcheckedobj.emit(todo)
  }

  onRemove(id : number){
    this.matdilog.open(GetconfirmComponent, {
      width : '500px',
      disableClose : true,
      data:`Are you sure do you want to remove this item whos id is ${id}`
    }).afterClosed().subscribe({
      next:res => {
        if(res ===true){
          this.emitremoveid.emit(id)
        }
      }
    })
  }

  onedit(todo : Itodo){
      this.emiteditobj.emit(todo)
  }
}
