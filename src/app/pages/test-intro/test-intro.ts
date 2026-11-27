import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { QuestionService } from '../../services/question';

@Component({
  selector: 'app-test-intro',
  imports: [RouterLink],
  templateUrl: './test-intro.html',
  styleUrl: './test-intro.css',
})
export class TestIntro implements OnInit {
  private readonly questionService = inject(QuestionService);

  ngOnInit(): void {
    this.questionService.loadQuestions().catch((error) => {
      console.error('Failed to preload questions:', error);
    });
  }
}
