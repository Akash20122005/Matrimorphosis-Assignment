
import { Injectable, signal } from '@angular/core';

export interface User {
  id: number;
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSignal = signal<User | null>(null);

  readonly currentUser = this.currentUserSignal.asReadonly();

  constructor() {
    this.checkAuth();
  }

  private checkAuth(): void {
    try {
      const storedUser = localStorage.getItem('currentUser');

      if (storedUser) {
        const user: unknown = JSON.parse(storedUser);

        if (
          typeof user === 'object' &&
          user !== null &&
          'id' in user &&
          'name' in user &&
          typeof user.id === 'number' &&
          typeof user.name === 'string'
        ) {
          this.currentUserSignal.set({
            id: user.id,
            name: user.name
          });
        } else {
          localStorage.removeItem('currentUser');
        }
      }
    } catch {
      localStorage.removeItem('currentUser');
    }
  }

  login(userId: number, userName: string): void {
    const user: User = {
      id: userId,
      name: userName
    };

    localStorage.setItem('currentUser', JSON.stringify(user));
    this.currentUserSignal.set(user);
  }

  logout(): void {
    localStorage.removeItem('currentUser');
    this.currentUserSignal.set(null);
  }

  isAuthor(postAuthorId: number): boolean {
    return this.currentUserSignal()?.id === postAuthorId;
  }
}
