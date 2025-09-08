import { Component, OnInit } from '@angular/core';
import { ItemService } from 'src/app/services/item.service';
import { CartService } from 'src/app/services/cart.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-item-list',
  templateUrl: './item-list.component.html',
  styleUrls: ['./item-list.component.css']
})

export class ItemListComponent implements OnInit {
  items: any[] = [];
  price?: number;
  category?: string;

  constructor(
    private itemService: ItemService,
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit() { this.load(); }

  load() {
    this.itemService.getItems(this.price, this.category).subscribe((res: any) => this.items = res);
  }

  addToCart(id: string) {
    this.cartService.addToCart(id).subscribe(() => alert('Added to cart!'));
  }

  goToCart() {
    this.router.navigate(['/cart']);
  }
}
