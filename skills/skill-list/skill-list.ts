import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
selector:'app-skill-list',
standalone:true,
templateUrl:'./skill-list.html'
})
export class SkillList{

skills:any[]=[];

constructor(private http:HttpClient){}

ngOnInit(){
this.http.get("http://localhost:9090/api/skills")
.subscribe((data:any)=>{
this.skills=data;
});
}

}