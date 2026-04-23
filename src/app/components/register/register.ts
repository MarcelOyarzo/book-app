import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';  // ← RouterLink
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],  // ← RouterLink
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterComponent {
  username = '';
  password = '';

  constructor(private auth: Auth, private router: Router) {}

  register() {
    const body = {
      username: this.username,
      passwordHash: this.password
    };

    this.auth.register(body).subscribe({
      next: (res: any) => {
        alert(res.message);
        this.router.navigate(['/']);
      },
      error: (err) => {
        alert(err.error?.message || 'Något gick fel');
      }
    });
  }
}