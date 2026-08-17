import { Component, OnInit } from '@angular/core';
import { Student } from './models/student.interface';
import { StudentService } from './services/student.service';
import { StudentForm } from './components/student-form/student-form';
import { StudentList } from './components/student-list/student-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [StudentForm, StudentList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  students: Student[] = [];
  showList: boolean = true;

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.students = this.studentService.getStudents();
  }

  onStudentCreated(studentData: { name: string; age: number; grade: number }) {
    this.students = this.studentService.addStudent(this.students, studentData);
  }

  onStudentDeleted(id: number) {
    this.students = this.studentService.deleteStudent(this.students, id);
  }

  toggleShowList() {
    this.showList = !this.showList;
  }

  get totalPassed(): number {
    let count = 0;
    for (let s of this.students) {
      if (s.grade >= 50) {
        count++;
      }
    }
    return count;
  }

  get totalFailed(): number {
    let count = 0;
    for (let s of this.students) {
      if (s.grade < 50) {
        count++;
      }
    }
    return count;
  }
}