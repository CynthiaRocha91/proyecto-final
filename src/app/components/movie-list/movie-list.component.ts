import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './movie-list.component.html',
  styleUrl: './movie-list.component.scss'
})

export class MovieListComponent implements OnInit {

  movies = [
    {
      id: 1,
      title: 'The Last Horizon',
      synopsis: 'Película de aventura y ciencia ficción disponible en el catálogo.',
      year: 2024
    },

    {
      id: 2,
      title: 'Shadow City',
      synopsis: 'Película de suspenso que forma parte de la base de datos de ejemplo.',
      year: 2023
    },

    {
      id: 3,
      title: 'Ocean Dreams',
      synopsis: 'Historia dramática con elementos visuales y narrativos.',
      year: 2022
    }
  ];

  constructor() {}

  ngOnInit(): void {

  }

}