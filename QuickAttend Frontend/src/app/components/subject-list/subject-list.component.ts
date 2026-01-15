import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LoginService } from 'src/app/services/login.service';
import { SubjectService } from 'src/app/services/subject.service';

@Component({
  selector: 'app-subject-list',
  templateUrl: './subject-list.component.html',
  styleUrls: ['./subject-list.component.css'],
})
export class SubjectListComponent {
  role!:string;
  subjects: any[] = [];

  constructor(private subjectService: SubjectService,private router:Router) {}

  ngOnInit() {
    this.role= String(localStorage.getItem('role'));
   this.getAllSubject();
  }

  getAllSubject(){
    this.subjectService.getAllSubject().subscribe((response) => {
      this.subjects = response;
    });
  }


  deleteSubject(id:number){

    this.subjectService.deleteSubject(id).subscribe(res =>{
      this.router.navigateByUrl('/get-all-subject');
      alert(res);


    })

  }
}
