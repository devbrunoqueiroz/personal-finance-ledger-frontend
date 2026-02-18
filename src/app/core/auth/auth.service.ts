import { Injectable, signal } from '@angular/core';
import { AuthMockApi } from '../../features/auth/data-access/auth.mock';
import { AuthUser } from '../../features/auth/models/AuthUser';
import { LoginRequest } from '../../features/auth/models/LoginRequest';
import { RegisterRequest } from '../../features/auth/models/RegisterRequest';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private tokenKey = 'token';
  private userKey = 'user';

  private _user = signal<AuthUser | null>(this.readUser());
  user = this._user.asReadonly();

  constructor(private mock: AuthMockApi) {}

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  isLogged(): boolean {
    return !!this.getToken();
  }

  async login(req: LoginRequest) {
    const res = await this.mock.login(req);
    localStorage.setItem(this.tokenKey, res.token);
    localStorage.setItem(this.userKey, JSON.stringify(res.user));
    this._user.set(res.user);
  }

  async register(req: RegisterRequest) {
    // você pode registrar e logar automaticamente, ou não
    const user = await this.mock.register(req);
    // auto-login opcional:
    await this.login({ usernameOrEmail: user.email, password: req.password });
  }

  logout() {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
    this._user.set(null);
  }

  private readUser(): AuthUser | null {
    const raw = localStorage.getItem(this.userKey);
    if (!raw) return null;
    try { return JSON.parse(raw) as AuthUser; } catch { return null; }
  }
}