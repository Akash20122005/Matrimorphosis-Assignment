
import { TestBed } from '@angular/core/testing';
import { PollComponent } from './poll';

describe('PollComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PollComponent]
    }).compileComponents();
  });

  function createComponent() {
    const fixture = TestBed.createComponent(PollComponent);
    fixture.detectChanges();
    return { fixture, component: fixture.componentInstance };
  }

  it('should create the component', () => {
    const { component } = createComponent();
    expect(component).toBeTruthy();
  });

  it('should start with four options and zero votes', () => {
    const { component } = createComponent();

    expect(component.options.length).toBe(4);
    expect(component.votes()).toEqual([0, 0, 0, 0]);
    expect(component.totalVotes()).toBe(0);
  });

  it('should increase the selected option vote and update total', () => {
    const { component } = createComponent();

    component.vote(0);

    expect(component.votes()).toEqual([1, 0, 0, 0]);
    expect(component.totalVotes()).toBe(1);
    expect(component.getPercentage(0)).toBe(100);
  });

  it('should prevent a second vote', () => {
    const { component } = createComponent();

    component.vote(0);
    component.vote(1);

    expect(component.votes()).toEqual([1, 0, 0, 0]);
    expect(component.totalVotes()).toBe(1);
  });

  it('should reset votes and allow voting again', () => {
    const { component } = createComponent();

    component.vote(0);
    component.resetPoll();

    expect(component.votes()).toEqual([0, 0, 0, 0]);
    expect(component.totalVotes()).toBe(0);
    expect(component.hasVoted()).toBe(false);

    component.vote(1);

    expect(component.votes()).toEqual([0, 1, 0, 0]);
    expect(component.totalVotes()).toBe(1);
  });

  it('should ignore invalid option indexes', () => {
    const { component } = createComponent();

    component.vote(-1);

    expect(component.votes()).toEqual([0, 0, 0, 0]);
    expect(component.totalVotes()).toBe(0);
  });
});
