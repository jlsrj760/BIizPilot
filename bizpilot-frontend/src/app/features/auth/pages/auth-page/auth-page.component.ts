import { Component, Input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-auth-page',
  imports: [MatButtonModule, MatCardModule, RouterLink],
  templateUrl: './auth-page.component.html',
  styleUrl: './auth-page.component.css'
})
export class AuthPageComponent {
  @Input() mode: 'login' | 'register' = 'login';
  protected readonly feedback = signal('');

  protected submit(event: Event): void {
    event.preventDefault();
    this.feedback.set('Authentication will be available when the API is connected.');
  }
}
