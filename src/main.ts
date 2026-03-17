import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideRouter } from '@angular/router';
import { LoginComponent } from './app/pages/login/login.component';
import { RecipesComponent } from './app/pages/recipes/recipes.component';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter([
      { path: '', component: LoginComponent },
      { path: 'recipes', component: RecipesComponent }
    ])
  ]
});