import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from 'src/app/modals/todo';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit, OnChanges{

  isineditmode : boolean = false
  @ViewChild('todoform') todoform! : NgForm
  @Output() emitnewtodo : EventEmitter<Itodo> = new EventEmitter<Itodo>()
  @Output() emitupdatetodo : EventEmitter<Itodo> = new EventEmitter<Itodo>()
  @Input() getedittodo! : Itodo
  constructor() { }
  ngOnChanges(changes: SimpleChanges): void {
    if(changes['getedittodo'].currentValue){
      this.isineditmode = true
      this.todoform.form.patchValue(this.getedittodo)
    }
  }

  ngOnInit(): void {
  }

  Addtodo(){
    if(this.todoform.valid){
      let newobj : Itodo = {
        ...this.todoform.value, todoId:Date.now()
      }
      this.emitnewtodo.emit(newobj)
      this.todoform.reset()
    }
  }

  onUpdate(){
    if(this.todoform.valid){
      let updated_obj : Itodo = {
        ...this.todoform.value, todoId : this.getedittodo.todoId
      }
      this.emitupdatetodo.emit(updated_obj)
      this.isineditmode = false
      this.todoform.reset()
    }
  }
}
