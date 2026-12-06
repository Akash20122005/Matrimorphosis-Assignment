import { Routes } from '@angular/router';
import { FeedbackListComponent } from './components/feedback-list/feedback-list';
import { AddFeedbackComponent } from './components/add-feedback/add-feedback';

export const routes: Routes = [
  {
    path: '',
    component: FeedbackListComponent
  },
  {
    path: 'add-feedback',
    component: AddFeedbackComponent
  },
  {
    path: '**',
    redirectTo: ''
  }
];