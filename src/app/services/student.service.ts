import { Injectable } from '@angular/core';
import { Student } from '../models/student.interface';

@Injectable({
  providedIn: 'root',
})
export class StudentService {
  private students: Student[] = [
    { id: 1, name: 'Ali Ahmed', age: 20, grade: 96, showDetails: false },
    { id: 2, name: 'Sara Mohamed', age: 22, grade: 72, showDetails: false },
    { id: 3, name: 'Omar Khaled', age: 19, grade: 45, showDetails: false }
  ];

  getStudents(): Student[] {
    return this.students;
  }

  addStudent(students: Student[], studentData: { name: string; age: number; grade: number }): Student[] {
    const newStudent: Student = {
      id: Date.now(),
      name: studentData.name,
      age: studentData.age,
      grade: studentData.grade,
      showDetails: false
    };
    return [...students, newStudent];
  }

  deleteStudent(students: Student[], id: number): Student[] {
    return students.filter((student) => student.id !== id);
  }
}