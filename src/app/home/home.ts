import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Header } from '../components/header/header';
import { Footer } from '../components/footer/footer';
import { Testimonials } from '../pages/testimonials/testimonials';

@Component({
  selector: 'app-home',
  imports: [RouterLink, Header, Footer, Testimonials],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  
}
