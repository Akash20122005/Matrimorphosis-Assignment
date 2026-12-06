import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Feedback } from '../models/feedback.model';

@Injectable({
  providedIn: 'root'
})
export class FeedbackService {

  private feedbacks: Feedback[] = [
    {
      id: 1,
      course: 'Artificial Intelligence',
      professor: 'Dr. Kumar',
      rating: 5,
      comment: 'Excellent teaching and practical examples.',
      date: '2026-10-10'
    },
    {
      id: 2,
      course: 'Data Structures',
      professor: 'Dr. Priya',
      rating: 4,
      comment: 'Clear explanations of complex concepts.',
      date: '2026-10-11'
    },
    {
      id: 3,
      course: 'Artificial Intelligence',
      professor: 'Dr. Kumar',
      rating: 3,
      comment: 'Good course, but more lab sessions are needed.',
      date: '2026-10-12'
    },
    {
      id: 4,
      course: 'Database Management',
      professor: 'Dr. Arun',
      rating: 5,
      comment: 'Very helpful and interactive sessions.',
      date: '2026-10-12'
    },
    {
      id: 5,
      course: 'Data Structures',
      professor: 'Dr. Priya',
      rating: 2,
      comment: 'The pace was too fast in some sessions.',
      date: '2026-10-13'
    }
  ];

  private feedbackSubject =
    new BehaviorSubject<Feedback[]>(this.feedbacks);

  getFeedbacks(): Observable<Feedback[]> {
    return this.feedbackSubject.asObservable();
  }

  getAll(): Observable<Feedback[]> {
    return this.getFeedbacks();
  }

  filterByRating(rating: number): Observable<Feedback[]> {
    const filtered = this.feedbacks.filter(
      feedback => rating === 0 || feedback.rating >= rating
    );
    return of(filtered);
  }

  filterByCourse(course: string): Observable<Feedback[]> {
    const filtered = this.feedbacks.filter(
      feedback => !course || feedback.course === course
    );
    return of(filtered);
  }

  addFeedback(feedback: Omit<Feedback, 'id' | 'date'>): boolean {
    if (
      !feedback.course.trim() ||
      !feedback.professor.trim() ||
      !feedback.comment.trim() ||
      !Number.isInteger(feedback.rating) ||
      feedback.rating < 1 ||
      feedback.rating > 5
    ) {
      return false;
    }

    const newFeedback: Feedback = {
      ...feedback,
      id: Math.max(0, ...this.feedbacks.map(item => item.id)) + 1,
      date: new Date().toISOString().slice(0, 10)
    };

    this.feedbacks = [...this.feedbacks, newFeedback];
    this.feedbackSubject.next(this.feedbacks);

    return true;
  }

  getAverageRating(course: string = ''): number {
    const filtered = course
      ? this.feedbacks.filter(item => item.course === course)
      : this.feedbacks;

    if (filtered.length === 0) {
      return 0;
    }

    const total = filtered.reduce(
      (sum, item) => sum + item.rating,
      0
    );

    return Number((total / filtered.length).toFixed(2));
  }

  getCourses(): string[] {
    return [...new Set(this.feedbacks.map(item => item.course))].sort();
  }
}