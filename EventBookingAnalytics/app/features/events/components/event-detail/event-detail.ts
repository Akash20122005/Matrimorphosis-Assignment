
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { EventModel } from '../../../../core/models/event.models';
import { EventService } from '../../../../core/services/event.service';

@Component({
  selector: 'app-event-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './event-detail.html',
  styleUrl: './event-detail.css'
})
export class EventDetail implements OnInit {
  event: EventModel | undefined;

  constructor(
    private route: ActivatedRoute,
    private eventService: EventService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = Number(params.get('id'));

      if (Number.isInteger(id) && id > 0) {
        this.eventService.getEventById(id).subscribe((event) => {
          this.event = event;
        });
      } else {
        this.event = undefined;
      }
    });
  }
}
