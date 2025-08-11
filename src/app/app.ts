import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <h1>Welcome to Angular Standalone App</h1>
    <router-outlet></router-outlet>
  `,
  styles: [`
    h1 {
      text-align: center;
      margin: 20px 0;
    }
  `]
})
export class AppComponent {}
