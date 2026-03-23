import type { Page } from '@playwright/test';

import { BasePage } from './base.page.js';

export class LoginPage extends BasePage {
  username;
  password;
  signInBtn;
  constructor(page : Page) {
    super(page);
  
  this.username = this.page.locator('#username');
  this.password = this.page.locator('#inputPassword');
  this.signInBtn = this.page.getByRole('button', { name: 'Sign In' });

  }

  async login(user: string, pass: string) {

    
    await this.fill(this.username, user);
    await this.fill(this.password, pass);
    await this.click(this.signInBtn);
    await this.page.waitForLoadState('load');
  }
}

