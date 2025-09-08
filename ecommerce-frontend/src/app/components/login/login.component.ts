import { Component } from '@angular/core';
import { AuthService } from 'src/app/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})

export class LoginComponent {
  email = ''; password = '';
  signupEmail = ''; signupPassword = '';

  constructor(private auth: AuthService, private router: Router) {}

  showLogin = true;
  toggleForm(event: Event) {
    event.preventDefault(); // avoid page reload
    this.showLogin = !this.showLogin;
  }

  login() {
    this.auth.login(this.email, this.password).subscribe(() => this.router.navigate(['/items']));
  }

  signup() {
    this.auth.signup(this.signupEmail, this.signupPassword).subscribe(() => alert('Signup done! Please login.'));
  }
}
