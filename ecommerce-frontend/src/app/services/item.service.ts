import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})

export class ItemService {
  constructor(private http: HttpClient) {}

  getItems(price?: number, category?: string) {
    let query = '';
    if (price) query += `price=${price}&`;
    if (category) query += `category=${category}&`;
    return this.http.get(`/api/items?${query}`);
  }
}
