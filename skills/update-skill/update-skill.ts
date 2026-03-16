import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
selector:'app-update-skill',
standalone:true,
imports:[FormsModule],
templateUrl:'./update-skill.html'
})
export class UpdateSkill{

skill:any={};

constructor(private http:HttpClient){}

updateSkill(){

this.http.put("http://localhost:9090/api/skills/"+this.skill.id,this.skill)
.subscribe(()=>{
alert("Skill Updated");
});

}

}