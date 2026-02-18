import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/auth/auth.service';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class LoginPage {
  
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
      await this.auth.login({
        usernameOrEmail: this.email,
        password: this.password
      });

      this.router.navigate(['/app/dashboard']);

    } catch (e: any) {
      this.error = e.message ?? 'Erro ao logar';
    }

    this.loading = false;
  }
}
