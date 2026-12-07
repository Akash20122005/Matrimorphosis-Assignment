
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { EventModel } from '../models/event.models';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  private readonly events: EventModel[] = [
    {
      id: 1,
      title: 'Angular Workshop',
      date: '2026-11-05',
      category: 'tech',
      description: 'A hands-on workshop covering Angular components and routing.',
      location: 'Coimbatore'
    },
    {
      id: 2,
      title: 'Career Guidance Session',
      date: '2026-11-08',
      category: 'hr',
      description: 'Learn about resume preparation, interviews, and career planning.',
      location: 'Seminar Hall'
    },
    {
      id: 3,
      title: 'Campus Fun Day',
      date: '2026-11-12',
      category: 'fun',
      description: 'A day of games, team activities, and student interaction.',
      location: 'College Ground'
    },
    {
      id: 4,
      title: 'Full Stack Training',
      date: '2026-11-15',
      category: 'training',
      description: 'Training on frontend development, backend APIs, and databases.',
      location: 'Computer Lab'
    }
  ];

  getEvents(): Observable<EventModel[]> {
    return of(this.events);
  }

  getEventById(id: number): Observable<EventModel | undefined> {
    return of(this.events.find((event) => event.id === id));
  }
}
