import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-fo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './fo.component.html',
  styleUrl: './fo.component.css'
})
export class FoComponent {
  orszagok = [
    {name: "Magyarország", capital: "Budapest", pop: 9781559},
    {name: "Németország", capital: "Berlin", pop: 82114224},
    {name: "Dánia", capital: "Koppenhága", pop: 5733551},
    {name: "Olaszország", capital: "Róma", pop: 59359900},
    {name: "Finnország", capital: "Helsinki", pop: 5523231}
  ]
}