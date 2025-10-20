import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Studente {
  nome: string;
  voto: number;
}

@Component({
  selector: 'app-esercizio3',
  imports: [CommonModule, FormsModule],
  templateUrl: './esercizio3.html',
  styleUrl: './esercizio3.css'
})

export class Esercizio3 {
 studenti: Studente[] = [
    { nome: 'Mario Rossi', voto: 9 },
    { nome: 'Luigi Bianchi', voto: 3 }
  ];

  nuovoNome: string = '';
  nuovoVoto: number | null = null;

  aggiungiStudente() {
    if (this.nuovoNome.trim() && this.nuovoVoto !== null && this.nuovoVoto >= 0 && this.nuovoVoto <= 30) {
      this.studenti.push({ nome: this.nuovoNome.trim(), voto: this.nuovoVoto });
      this.nuovoNome = '';
      this.nuovoVoto = null;
    }
  }

  rimuoviStudente(index: number) {
    this.studenti.splice(index, 1);
  }
}