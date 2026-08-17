import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-student-form',
  imports: [ReactiveFormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css',
})
export class StudentForm {
  @Output() studentCreated = new EventEmitter<{ name: string; age: number; grade: number }>();

  studentForm = new FormGroup({
    name: new FormControl('', [Validators.required]),
    age: new FormControl<number | null>(null, [Validators.required, Validators.min(18)]),
    grade: new FormControl<number | null>(null, [Validators.required, Validators.min(0), Validators.max(100)]),
  });

  onSubmit() {
    if (this.studentForm.valid) {
      const formValue = {
        name: this.studentForm.value.name!,
        age: Number(this.studentForm.value.age),
        grade: Number(this.studentForm.value.grade),
      };
      
      this.studentCreated.emit(formValue);
      this.studentForm.reset();
    }
  }
}