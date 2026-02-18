import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/auth/auth.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.page.html',
  styleUrl: './register.page.scss'
})
export class RegisterPage {
  name = '';
  email = '';
  password = '';

  loading = false;
  error = '';

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  async onSubmit() {
    this.error = '';
    this.loading = true;

    try {
      await this.auth.register({
        name: this.name.trim(),
        email: this.email.trim(),
        password: this.password
      });

      // se register auto-logar, vai direto pro app
      this.router.navigate(['/app/dashboard']);

    } catch (e: any) {
      this.error = e?.message ?? 'Erro ao criar conta';
    } finally {
      this.loading = false;
    }
  }
}