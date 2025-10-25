import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  standalone: true,
  imports: [CommonModule]
})

export class HomeComponent implements OnInit {

  
  menu = {
    bebidas: [
      { name: 'Balde de Brahma (5)', price: 'R$ 6,00', img: "../assets/images/cerveja.jpg" },
      { name: 'Coca-Cola Lata', price: 'R$ 8,50', img: 'assets/images/coca.PNG' },
      { name: 'Drinks', price: 'R$ 4,00', img: 'assets/images/drinks.jpg' },
      { name: 'Água', price: 'R$ 4,00', img: 'assets/images/agua.jpg' },
    ],
    comidas: [
      { name: 'Salgadinho', price: 'R$ 18,00', img: 'assets/images/salgadinho.png' },
      { name: 'Batata Frita', price: 'R$ 22,50', img: 'assets/images/batata.png' },
      { name: 'Sacanagem', price: 'R$ 32,00', img: 'assets/images/sacanagem.png' },
    ],
    produtos: [
      { name: 'Abridor de garrafa', price: 'R$ 79,90', img: 'assets/images/abridor.PNG' },
      { name: 'Isqueiro', price: 'R$ 12,00', img: 'assets/images/isqueiro.PNG' },
      { name: 'Copo', price: 'R$ 12,00', img: "assets/images/copo.PNG" },
    ],
  };

  private storageKey = 'cardapio.menu.v1';


  ngOnInit(): void {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          this.menu = parsed;
        }
      }
    } catch (e) {
      console.warn('Failed to load menu from storage', e);
    }
  }

  // fallback handler for <img> tags - sets a fallback src if load fails
  onImgError(event: Event) {
    const img = event.target as HTMLImageElement | null;
    if (!img) return;
    // prevent infinite loop in case fallback also fails

  }
}
