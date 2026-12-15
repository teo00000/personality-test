import { Component } from '@angular/core';
import { Testimonials } from '../testimonials/testimonials';

@Component({
  selector: 'app-mentor',
  imports: [Testimonials],
  templateUrl: './mentor.html',
  styleUrl: './mentor.css',
})
export class Mentor {}
