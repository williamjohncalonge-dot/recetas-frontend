import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { RecipeService, RecipeDTO } from '../../services/recipe.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-recipes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './recipes.component.html'
})
export class RecipesComponent implements OnInit {

  recipes: RecipeDTO[] = [];
  selected: Set<string> = new Set();
  page = 0;
  size = 10;
  totalItems = 0;

  constructor(private recipeService: RecipeService, private cd: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadRecipes();
  }

  loadRecipes() {
    this.recipeService.getRecipes(this.page, this.size).subscribe(res => {
      this.recipes = res.items;
      this.totalItems = res.totalItems;
      this.selected.clear();
      this.cd.detectChanges();
    });
  }

  toggleSelection(id: string) {
    if (this.selected.has(id)) this.selected.delete(id);
    else this.selected.add(id);
  }

  toggleAll(event: any) {
    if (event.target.checked) {
      this.recipes.forEach(r => this.selected.add(r.id));
    } else {
      this.selected.clear();
    }
  }

  deleteSelected() {
    if (this.selected.size === 0) return;
      this.recipeService.deleteRecipes(Array.from(this.selected)).subscribe(() => {
      this.loadRecipes();
    });
  }

  // Paginación simple
  nextPage() {
    if ((this.page + 1) * this.size < this.totalItems) {
      this.page++;
      this.loadRecipes();
    }
  }

  prevPage() {
    if (this.page > 0) {
      this.page--;
      this.loadRecipes();
    }
  }

  get totalPages(): number {
    return Math.ceil(this.totalItems / this.size);
  }

  get hasNext(): boolean {
    return (this.page + 1) * this.size < this.totalItems;
  }

  get hasPrevious(): boolean {
    return this.page > 0;
  }
}