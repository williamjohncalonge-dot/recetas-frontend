import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html'
})
export class LoginComponent {
  constructor(private router: Router) {}

  login() {
    // Redirige directamente a la página de recetas
    this.router.navigate(['/recipes']);
  }
}