import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { CardModule } from 'primeng/card';
import { IStudent } from '../../../models/student.model';
import { StudentService } from '../../../services/student.service';

@Component({
  selector: 'app-student-edit',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonModule, InputTextModule, CardModule],
  templateUrl: './student-edit.html',
  styleUrls: ['./student-edit.css'],
})
export class StudentEditComponent {
  @Input() student!: IStudent;
  @Output() cancelEdit = new EventEmitter<void>();

  constructor(private studentService: StudentService) {}

  onSubmit(): void {
    if (!this.student.id || !this.student.name || !this.student.age) {
      return;
    }
    this.studentService.updateStudent({ ...this.student });
    this.cancelEdit.emit();
  }

  onCancel(): void {
    this.cancelEdit.emit();
  }
}
