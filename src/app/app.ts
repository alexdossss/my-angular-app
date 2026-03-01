import { Component } from '@angular/core';
import { InterviewFormComponent } from './interview-form/interview-form.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [InterviewFormComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
