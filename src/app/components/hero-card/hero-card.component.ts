import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-hero-card',
  standalone: true,
  imports: [CommonModule, MatButtonModule],
  template: `
    <div class="hero-card-container">
      <ng-content></ng-content>
    </div>
  `,
  styleUrl: './hero-card.component.scss',
})
export class HeroCardComponent {}
