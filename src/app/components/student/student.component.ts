import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { IStudent } from '../../models/student.model';
import { StudentAddComponent } from './student-add/student-add';
import { StudentDetailsComponent } from './student-details/student-details';
import { StudentEditComponent } from './student-edit/student-edit';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [
    CommonModule,
    TableModule,
    ButtonModule,
    CardModule,
    StudentAddComponent,
    StudentDetailsComponent,
    StudentEditComponent
  ],
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.css'],
})
export class StudentListComponent {
  constructor(private studentService: StudentService) {}

  get students(): IStudent[] {
    return this.studentService.getStudents();
  }

  selectedStudent: IStudent | null = null;
  editingStudent: IStudent | null = null;

  deleteStudent(id: number): void {
    this.studentService.deleteStudent(id);
    if (this.selectedStudent?.id === id) this.selectedStudent = null;
    if (this.editingStudent?.id === id) this.cancelEdit();
  }

  viewDetails(student: IStudent): void {
    this.selectedStudent = student;
    this.editingStudent = null;
  }

  editStudent(student: IStudent): void {
    this.editingStudent = { ...student };
    this.selectedStudent = null;
  }

  cancelEdit(): void {
    this.editingStudent = null;
  }
}
