import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { IStudent } from '../../../models/student.model';

@Component({
  selector: 'app-student-details',
  standalone: true,
  imports: [CommonModule, CardModule, ButtonModule],
  templateUrl: './student-details.html',
  styleUrls: ['./student-details.css'],
})
export class StudentDetailsComponent {
  @Input() student!: IStudent;
}
