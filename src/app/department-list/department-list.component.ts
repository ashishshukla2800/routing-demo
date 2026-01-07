import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute, ParamMap } from '@angular/router';

@Component({
  selector: 'app-department-list',
  template: `
    <h3>department-list works!</h3>
    <ul class="items">
      <li (click)="onSelect(department)" [class.selected]="isSelected(department)" *ngFor="let department of departments">

        <span class ="badge">{{department.id}}</span> {{department.name}}
      
      </li>
    </ul>
  `,
  styles: []
})
export class DepartmentListComponent implements OnInit {

public selectedId;  
departments = [
  {"id":1, name:"Angular"},
  {"id":2, name:"Node"},
  {"id":3, name:"MongoDB"},
  {"id":4, name:"Ruby"},
  {"id":5, name:"Bootstrap"}
];

  constructor(private router : Router, private route : ActivatedRoute) { }

  ngOnInit() {
    //Now here we will retrive the id parameter from department-detail using the paramMap observable
    this.route.paramMap.subscribe((params: ParamMap) => {//paramMap observable way(copy/paste code from details)
       let id = parseInt(params.get('id'));
       this.selectedId = id;
      });
  }

  onSelect(department){
       //this.router.navigate(['/departments',department.id])  //optional rout parameter

       this.router.navigate([department.id], {relativeTo: this.route});
  }

  isSelected(department){
    return department.id === this.selectedId;
}
}


