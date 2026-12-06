import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Feedback } from '../../models/feedback.model';
import { FeedbackService } from '../../services/feedback';

@Component({
  selector: 'app-feedback-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './feedback-list.html',
  styleUrl: './feedback-list.css'
})
export class FeedbackListComponent implements OnInit {

  allFeedbacks: Feedback[] = [];
  filteredFeedbacks: Feedback[] = [];
  courses: string[] = [];

  selectedRating = 0;
  selectedCourse = '';

  constructor(private feedbackService: FeedbackService) {}

  ngOnInit(): void {
    this.courses = this.feedbackService.getCourses();

    this.feedbackService.getFeedbacks().subscribe(feedbacks => {
      this.allFeedbacks = feedbacks;
      this.applyFilters();
    });
  }

  onFilterChange(): void {
    this.applyFilters();
  }

  applyFilters(): void {
    this.filteredFeedbacks = this.allFeedbacks.filter(feedback => {
      const matchesRating =
        this.selectedRating === 0 ||
        feedback.rating >= this.selectedRating;

      const matchesCourse =
        !this.selectedCourse ||
        feedback.course === this.selectedCourse;

      return matchesRating && matchesCourse;
    });
  }

  getAverageRating(course: string = ''): number {
    return this.feedbackService.getAverageRating(course);
  }

  getStars(rating: number): string {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  }
}