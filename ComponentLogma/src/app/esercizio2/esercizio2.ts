import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-esercizio2',
  imports: [CommonModule],
  templateUrl: './esercizio2.html',
  styleUrl: './esercizio2.css'
})
export class Esercizio2 {
elementi = ['Primo', 'Secondo', 'Terzo'];
}
