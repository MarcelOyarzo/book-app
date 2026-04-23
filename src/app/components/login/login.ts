import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';  
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],  
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  username = '';
  password = '';

  constructor(private auth: Auth, private router: Router) {}

  login() {
    const body = {
      username: this.username,
      passwordHash: this.password
    };

    this.auth.login(body).subscribe({
      next: (res: any) => {
        localStorage.setItem('token', res.token);
        this.router.navigate(['/books']);
      },
      error: () => {
        alert('Fel användarnamn eller lösenord');
      }
    });
  }
}