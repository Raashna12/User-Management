import { Component, OnInit } from '@angular/core';
import {User} from '../../services/user'

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users implements OnInit{
  users: any[] = [];

  constructor(private userService: User){}

  ngOnInit(){
    this.userService.getUsers().subscribe((data:any)=>{
      this.users = data;
    });
  }
}
