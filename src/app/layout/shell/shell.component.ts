import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-shell',
  imports: [RouterOutlet],
  template: `
    <div class="app-shell">
      <!-- navbar aqui -->
      <router-outlet />
    </div>
  `
})
export class ShellComponent {}