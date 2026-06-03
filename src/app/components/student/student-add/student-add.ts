import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { CardModule } from 'primeng/card';
import { IStudent } from '../../../models/student.model';
import { StudentService } from '../../../services/student.service';

@Component({
  selector: 'app-student-add',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonModule, InputTextModule, CardModule],
  templateUrl: './student-add.html',
  styleUrls: ['./student-add.css'],
})
export class StudentAddComponent {
  constructor(private studentService: StudentService) {}

  newStudent: IStudent = { id: 0, name: '', age: 0 };

  onSubmit(): void {
    if (!this.newStudent.name || !this.newStudent.age) {
      return;
    }
    this.studentService.addStudent({ ...this.newStudent });
    this.newStudent = { id: 0, name: '', age: 0 };
  }
}
