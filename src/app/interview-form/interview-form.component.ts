import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { ResultsModalComponent } from '../results-modal/results-modal.component';

@Component({
  selector: 'app-interview-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSelectModule,
    MatCheckboxModule,
    MatIconModule,
    MatDialogModule,
    MatCardModule,
    MatDividerModule
  ],
  templateUrl: './interview-form.component.html',
  styleUrl: './interview-form.component.css'
})
export class InterviewFormComponent {
  private fb = inject(FormBuilder);
  private dialog = inject(MatDialog);

  interviewForm: FormGroup;
  programmingLanguages = [
    { id: 1, name: 'JavaScript' },
    { id: 2, name: 'Python' },
    { id: 3, name: 'Java' },
    { id: 4, name: 'C++' },
    { id: 5, name: 'C#' },
    { id: 6, name: 'TypeScript' },
    { id: 7, name: 'Go' },
    { id: 8, name: 'Rust' }
  ];

  constructor() {
    this.interviewForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10,}$/)]],
      position: ['', Validators.required],
      yearsOfExperience: ['', Validators.required],
      programmingLanguages: [[]],
      interviewDate: ['', Validators.required],
      interviewTime: ['', Validators.required],
      additionalInfo: ['']
    });
  }

  onLanguageChange(language: any, event: any) {
    const languages = this.interviewForm.get('programmingLanguages')?.value || [];
    if (event.checked) {
      languages.push(language.name);
    } else {
      const index = languages.indexOf(language.name);
      if (index > -1) {
        languages.splice(index, 1);
      }
    }
    this.interviewForm.get('programmingLanguages')?.setValue(languages);
  }

  onSubmit() {
    if (this.interviewForm.valid) {
      const dialogRef = this.dialog.open(ResultsModalComponent, {
        width: '600px',
        data: this.interviewForm.value,
        disableClose: false
      });
    }
  }

  resetForm() {
    this.interviewForm.reset();
  }
}
