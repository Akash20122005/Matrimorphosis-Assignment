
import { Component, signal, computed } from '@angular/core';

interface PollOption {
  id: number;
  name: string;
}

@Component({
  selector: 'app-poll',
  standalone: true,
  imports: [],
  templateUrl: './poll.html',
  styleUrl: './poll.css'
})
export class PollComponent {
  pollQuestion = 'Which frontend framework do you prefer?';

  options: PollOption[] = [
    { id: 1, name: 'Angular' },
    { id: 2, name: 'React' },
    { id: 3, name: 'Vue' },
    { id: 4, name: 'Svelte' }
  ];

  votes = signal<number[]>([0, 0, 0, 0]);

  hasVoted = signal<boolean>(false);

  totalVotes = computed(() =>
    this.votes().reduce((total, count) => total + count, 0)
  );

  getPercentage(index: number): number {
    const total = this.totalVotes();

    if (total === 0) {
      return 0;
    }

    return Math.round((this.votes()[index] / total) * 100);
  }

  vote(index: number): void {
    if (this.hasVoted() || index < 0 || index >= this.options.length) {
      return;
    }

    this.votes.update(currentVotes =>
      currentVotes.map((count, i) =>
        i === index ? count + 1 : count
      )
    );

    this.hasVoted.set(true);
  }

  resetPoll(): void {
    this.votes.set(this.options.map(() => 0));
    this.hasVoted.set(false);
  }
}
