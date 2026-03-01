import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule, MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-results-modal',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatCardModule,
    MatDividerModule,
    MatIconModule
  ],
  templateUrl: './results-modal.component.html',
  styleUrl: './results-modal.component.css',
  providers: [DatePipe]
})
export class ResultsModalComponent {
  dialogRef = inject(MatDialogRef<ResultsModalComponent>);
  data = inject(MAT_DIALOG_DATA);
  datePipe = inject(DatePipe);

  get formattedData() {
    return {
      fullName: this.data.fullName,
      email: this.data.email,
      phone: this.data.phone,
      position: this.data.position,
      yearsOfExperience: this.data.yearsOfExperience,
      programmingLanguages: this.data.programmingLanguages,
      interviewDate: this.datePipe.transform(this.data.interviewDate, 'MMM dd, yyyy'),
      interviewTime: this.data.interviewTime,
      additionalInfo: this.data.additionalInfo
    };
  }

  close() {
    this.dialogRef.close();
  }

  print() {
    window.print();
  }
}
