import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  constructor(private http: HttpClient) {}

  getCart() {
    return this.http.get('/api/cart');
  }

  addToCart(itemId: string, quantity: number = 1) {
    return this.http.post('/api/cart/add', { itemId, quantity });
  }

  removeFromCart(itemId: string) {
    return this.http.post('/api/cart/remove', { itemId });
  }
}
