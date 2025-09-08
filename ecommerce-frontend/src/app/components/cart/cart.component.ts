import { Component, OnInit } from '@angular/core';
import { CartService } from 'src/app/services/cart.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})

export class CartComponent implements OnInit {
  cart: any;

  constructor(private cartService: CartService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.cartService.getCart().subscribe(res => this.cart = res);
  }

  remove(itemId: string) {
    this.cartService.removeFromCart(itemId).subscribe(() => this.load());
  }
}

