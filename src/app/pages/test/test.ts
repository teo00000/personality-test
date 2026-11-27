import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Question, QuestionService } from '../../services/question';

@Component({
  selector: 'app-test',
  imports: [RouterLink],
  templateUrl: './test.html',
  styleUrl: './test.css',
})
export class Test implements OnInit {
  private readonly questionService = inject(QuestionService);

  readonly questions = signal<Question[]>([]);
  readonly currentIndex = signal(0);
  readonly selectedAnswers = signal<Record<number, number>>({}); // questionId -> optionId
  readonly isLoading = signal(true);
  readonly hasError = signal(false);

  readonly currentQuestion = computed(() => this.questions()[this.currentIndex()]);

  readonly progress = computed(() => {
    const total = this.questions().length;
    return total ? Math.round(((this.currentIndex() + 1) / total) * 100) : 0;
  });

  async ngOnInit(): Promise<void> {
    try {
      const questions = await this.questionService.loadQuestions();

      if (!questions.length) {
        throw new Error('No questions available.');
      }

      this.questions.set(questions);
    } catch (error) {
      console.error('Failed to load questions:', error);
      this.hasError.set(true);
    } finally {
      this.isLoading.set(false);
    }
  }

  selectAnswer(questionId: number, optionId: number): void {
    this.selectedAnswers.update((answers) => ({ ...answers, [questionId]: optionId }));
  }

  previous(): void {
    this.currentIndex.update((i) => Math.max(i - 1, 0));
  }

  next(): void {
    this.currentIndex.update((i) => Math.min(i + 1, this.questions().length - 1));
  }
}
