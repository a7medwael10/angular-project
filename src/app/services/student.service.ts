import { Injectable } from '@angular/core';
import { IStudent } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private students: IStudent[] = [
    { id: 1, name: 'Ahmed', age: 22 },
    { id: 2, name: 'Ali', age: 20 },
    { id: 3, name: 'Sara', age: 21 }
  ];

  getStudents(): IStudent[] {
    return this.students;
  }

  getStudentById(id: number): IStudent | undefined {
    return this.students.find(s => s.id === id);
  }

  addStudent(student: IStudent): void {
    // Generate simple ID if none provided
    if (!student.id) {
      student.id = this.students.length > 0 
        ? Math.max(...this.students.map(s => s.id)) + 1 
        : 1;
    }
    this.students.push(student);
  }

  updateStudent(student: IStudent): void {
    const index = this.students.findIndex(s => s.id === student.id);
    if (index !== -1) {
      this.students[index] = { ...student };
    }
  }

  deleteStudent(id: number): void {
    this.students = this.students.filter(s => s.id !== id);
  }
}
