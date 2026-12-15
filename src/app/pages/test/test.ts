import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Question, QuestionService } from '../../services/question';
import { AuthService } from '../../services/auth';
import { TestSubmissionService } from '../../services/test-submission';

@Component({
  selector: 'app-test',
  imports: [RouterLink],
  templateUrl: './test.html',
  styleUrl: './test.css',
})
export class Test implements OnInit {
  private readonly questionService = inject(QuestionService);
  private readonly authService = inject(AuthService);
  private readonly submissionService = inject(TestSubmissionService);

  readonly questions = signal<Question[]>([]);
  readonly currentIndex = signal(0);
  readonly selectedAnswers = signal<Record<number, number>>({}); // questionId -> optionId
  readonly submissionId = signal<string | null>(null);
  readonly isLoading = signal(true);
  readonly hasError = signal(false);
  readonly isSaving = signal(false);
  readonly saveError = signal(false);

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
      // 2. Get or create the anonymous user session
      await this.authService.ensureSession();

      // 3. Get or create this user's test submission
      const id = await this.submissionService.getOrCreateSubmission();

      this.submissionId.set(id);

      // Retrieve answers previously saved in Supabase
      const savedAnswers = await this.submissionService.getSavedAnswers(id);

      // Restore the selected answers in Angular
      const restoredAnswers: Record<number, number> = {};

      for (const answer of savedAnswers) {
        restoredAnswers[answer.question_id] = answer.answer_option_id;
      }

      this.selectedAnswers.set(restoredAnswers);

      // Continue from the first unanswered question
      const firstUnansweredIndex = questions.findIndex((question) => !restoredAnswers[question.id]);

      this.currentIndex.set(
        firstUnansweredIndex === -1 ? questions.length - 1 : firstUnansweredIndex,
      );

      console.log('Test submission ready:', id);
      console.log('Restored answers:', savedAnswers.length);
    } catch (error) {
      console.error('Failed to load questions:', error);
      this.hasError.set(true);
    } finally {
      this.isLoading.set(false);
    }
  }

  async selectAnswer(questionId: number, optionId: number): Promise<void> {
    const submissionId = this.submissionId();

    if (!submissionId || this.isSaving()) {
      return;
    }

    this.isSaving.set(true);
    this.saveError.set(false);

    try {
      // Save the answer in Supabase first
      await this.submissionService.saveAnswer(submissionId, questionId, optionId);

      // Update the UI only after Supabase confirms success
      this.selectedAnswers.update((answers) => ({
        ...answers,
        [questionId]: optionId,
      }));

      console.log('Answer saved:', questionId, optionId);
    } catch (error) {
      console.error('Failed to save answer:', error);
      this.saveError.set(true);
    } finally {
      this.isSaving.set(false);
    }
  }

  previous(): void {
    this.currentIndex.update((i) => Math.max(i - 1, 0));
  }

  next(): void {
    this.currentIndex.update((i) => Math.min(i + 1, this.questions().length - 1));
  }
}
