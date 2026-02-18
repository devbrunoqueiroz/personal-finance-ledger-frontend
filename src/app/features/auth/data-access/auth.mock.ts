import { Injectable } from '@angular/core';
import { AuthUser } from '../models/AuthUser';
import { RegisterRequest } from '../models/RegisterRequest';
import { LoginRequest } from '../models/LoginRequest';
import { LoginResponse } from '../models/LoginResponse';

type StoredUser = AuthUser & { password: string };

@Injectable({ providedIn: 'root' })
export class AuthMockApi {
  private storageKey = 'mock_users_v1';

  private load(): StoredUser[] {
    const raw = localStorage.getItem(this.storageKey);
    if (!raw) return [
      { id: '1', username: 'demo', email: 'demo@demo.com', password: 'demo' }
    ];
    try { return JSON.parse(raw) as StoredUser[]; } catch { return []; }
  }

  private save(users: StoredUser[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(users));
  }

  async register(req: RegisterRequest): Promise<AuthUser> {
    await this.delay(250);
    const users = this.load();

    const exists = users.some(u =>
      u.username.toLowerCase() === req.username.toLowerCase() ||
      u.email.toLowerCase() === req.email.toLowerCase()
    );
    if (exists) throw new Error('Usuário ou email já existe.');

    const user: StoredUser = {
      id: crypto.randomUUID(),
      username: req.username,
      email: req.email,
      password: req.password
    };

    users.push(user);
    this.save(users);

    const { password, ...safe } = user;
    return safe;
  }

  async login(req: LoginRequest): Promise<LoginResponse> {
    await this.delay(250);
    const users = this.load();

    const user = users.find(u =>
      u.username.toLowerCase() === req.usernameOrEmail.toLowerCase() ||
      u.email.toLowerCase() === req.usernameOrEmail.toLowerCase()
    );

    if (!user || user.password !== req.password) {
      throw new Error('Credenciais inválidas.');
    }

    const token = `mock.${btoa(user.id)}.${Date.now()}`;

    const { password, ...safe } = user;
    return { token, user: safe };
  }

  private delay(ms: number) {
    return new Promise<void>(res => setTimeout(res, ms));
  }
}