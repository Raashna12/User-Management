import { Component, OnInit } from '@angular/core';
import {User} from '../../services/user'
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Validators } from '@angular/forms';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [ReactiveFormsModule,CommonModule ],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users implements OnInit{
  users: any[] = [];

  form = new FormGroup({
    name: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email])
  });
  
  constructor(private userService: User){}

  ngOnInit(){
    this.userService.getUsers().subscribe((data:any)=>{
      this.users = data;
    });
  }

  addUser(){
    this.users.push(this.form.value);
    this.form.reset();
  }

  deleteUser(index: number){
    this.users.splice(index, 1);
  }
}
