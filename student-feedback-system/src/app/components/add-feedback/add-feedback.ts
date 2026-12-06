import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Router } from '@angular/router';
import { FeedbackService } from '../../services/feedback';

@Component({
  selector: 'app-add-feedback',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-feedback.html',
  styleUrl: './add-feedback.css'
})
export class AddFeedbackComponent {

  feedbackForm: FormGroup;
  submitted = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private feedbackService: FeedbackService,
    private router: Router
  ) {
    this.feedbackForm = this.fb.group({
      course: ['', Validators.required],
      professor: ['', Validators.required],
      rating: [
        '',
        [
          Validators.required,
          Validators.min(1),
          Validators.max(5),
          Validators.pattern(/^[1-5]$/)
        ]
      ],
      comment: ['', [Validators.required, Validators.minLength(5)]]
    });
  }

  get f() {
    return this.feedbackForm.controls;
  }

  submitFeedback(): void {
    this.submitted = true;
    this.successMessage = '';
    this.errorMessage = '';

    if (this.feedbackForm.invalid) {
      this.feedbackForm.markAllAsTouched();
      return;
    }

    const formValue = this.feedbackForm.getRawValue();

    const success = this.feedbackService.addFeedback({
      course: String(formValue.course).trim(),
      professor: String(formValue.professor).trim(),
      rating: Number(formValue.rating),
      comment: String(formValue.comment).trim()
    });

    if (success) {
      this.successMessage = 'Feedback submitted successfully!';

      this.feedbackForm.reset();
      this.submitted = false;

      setTimeout(() => {
        this.router.navigate(['/']);
      }, 800);
    } else {
      this.errorMessage =
        'Unable to submit feedback. Check all fields and try again.';
    }
  }

  cancel(): void {
    this.router.navigate(['/']);
  }
}