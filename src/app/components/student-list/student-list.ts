import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Student } from '../../models/student.interface';

@Component({
  selector: 'app-student-list',
  imports: [FormsModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css',
})
export class StudentList {
  @Input() students: Student[] = [];
  @Output() studentDeleted = new EventEmitter<number>();

  searchTerm: string = '';
  sortByGradeAsc: boolean = true;

  deleteStudent(id: number) {
    this.studentDeleted.emit(id);
  }

  toggleDetails(student: Student) {
    student.showDetails = !student.showDetails;
  }

  getGradeStatus(grade: number): string {
    if (grade >= 95) return 'Excellent';
    if (grade >= 80) return 'Very Good';
    if (grade >= 65) return 'Good';
    if (grade >= 50) return 'Pass';
    return 'Failed';
  }

  get filteredStudents(): Student[] {
    return this.students.filter((student) =>
      student.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  sortStudents() {
    this.sortByGradeAsc = !this.sortByGradeAsc;
    this.students.sort((a, b) => {
      return this.sortByGradeAsc ? a.grade - b.grade : b.grade - a.grade;
    });
  }
}