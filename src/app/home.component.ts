import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  standalone: true,
  imports: [CommonModule]
})
export class HomeComponent {
  menu = {
    bebidas: [
      { name: 'Coca-Cola', price: 'R$ 6,00', img: 'assets/images/coca.jpg' },
      { name: 'Suco Natural', price: 'R$ 8,50', img: 'assets/images/suco.jpg' },
      { name: 'Café', price: 'R$ 4,00', img: 'assets/images/cafe.jpg' },
    ],
    comidas: [
      { name: 'X-Burguer', price: 'R$ 18,00', img: 'assets/images/burger.jpg' },
      { name: 'Salada Caesar', price: 'R$ 22,50', img: 'assets/images/salada.jpg' },
      { name: 'Pizza Marguerita', price: 'R$ 32,00', img: 'assets/images/pizza.jpg' },
    ],
    produtos: [
      { name: 'Combo Família', price: 'R$ 79,90', img: 'assets/images/combo.jpg' },
      { name: 'Sobremesa do Dia', price: 'R$ 12,00', img: 'assets/images/sobremesa.jpg' },
    ],
  };

  private storageKey = 'cardapio.menu.v1';

  ngOnInit(): void {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        // basic validation
        if (parsed && typeof parsed === 'object') {
          this.menu = parsed;
        }
      }
    } catch (e) {
      // ignore parse errors and keep defaults
      console.warn('Failed to load menu from storage', e);
    }
  }
}
