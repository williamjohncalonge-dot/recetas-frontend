import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface RecipeDTO {
  id: string;
  name: string;
  ingredients: string[];
  steps: string[];
  difficulty: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  page: number;
  size: number;
  totalItems: number;
}

@Injectable({
  providedIn: 'root'
})
export class RecipeService {

  private baseUrl = '/api/v1/recipes';

  constructor(private http: HttpClient) {}

  getRecipes(page: number, size: number): Observable<PaginatedResponse<RecipeDTO>> {
    const params = new HttpParams()
      .set('pageNumber', page)
      .set('pageSize', size);

    return this.http.get<PaginatedResponse<RecipeDTO>>(this.baseUrl, { params });
  }

  deleteRecipes(ids: string[]): Observable<void> {
    return this.http.request<void>('delete', this.baseUrl, { body: ids });
  }
}