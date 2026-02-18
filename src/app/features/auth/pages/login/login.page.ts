import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/auth/auth.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule,
     RouterLink],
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
