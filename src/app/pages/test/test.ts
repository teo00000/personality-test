import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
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
  private readonly router = inject(Router);

  readonly questions = signal<Question[]>([]);
  readonly currentIndex = signal(0);
  readonly selectedAnswers = signal<Record<number, number>>({}); // questionId -> optionId
  readonly submissionId = signal<string | null>(null);
  readonly isLoading = signal(true);
  readonly hasError = signal(false);
  readonly isSaving = signal(false);
  readonly saveError = signal(false);
  readonly isUpdatingProgress = signal(false);
  readonly progressSaveError = signal(false);
  readonly isCompleting = signal(false);
  readonly completionError = signal(false);
  readonly isCompleted = signal(false);
  readonly isGeneratingResult = signal(false);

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

      const savedPosition = await this.submissionService.getSavedProgress(id);

      // Continue from the first unanswered question
      const savedIndex = questions.findIndex((question) => question.position === savedPosition);

      const firstUnansweredIndex = questions.findIndex((question) => !restoredAnswers[question.id]);
      this.currentIndex.set(
        savedIndex >= 0
          ? savedIndex
          : firstUnansweredIndex === -1
            ? questions.length - 1
            : firstUnansweredIndex,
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

  private async navigateTo(index: number): Promise<void> {
    const question = this.questions()[index];
    const submissionId = this.submissionId();

    if (!question || !submissionId || this.isSaving() || this.isUpdatingProgress()) {
      return;
    }

    this.isUpdatingProgress.set(true);
    this.progressSaveError.set(false);

    try {
      await this.submissionService.saveProgress(submissionId, question.position);

      this.currentIndex.set(index);
    } catch (error) {
      console.error('Failed to save test progress:', error);
      this.progressSaveError.set(true);
    } finally {
      this.isUpdatingProgress.set(false);
    }
  }

  previous(): Promise<void> {
    return this.navigateTo(Math.max(this.currentIndex() - 1, 0));
  }

  next(): Promise<void> {
    return this.navigateTo(Math.min(this.currentIndex() + 1, this.questions().length - 1));
  }

  async completeTest(): Promise<void> {
    const submissionId = this.submissionId();

    if (
      !submissionId ||
      this.isSaving() ||
      this.isUpdatingProgress() ||
      this.isCompleting() ||
      this.isGeneratingResult()
    ) {
      return;
    }

    const allQuestionsAnswered = this.questions().every(
      (question) => !!this.selectedAnswers()[question.id],
    );

    if (!allQuestionsAnswered) {
      return;
    }

    this.isCompleting.set(true);
    this.completionError.set(false);

    try {
      // Complete only once
      if (!this.isCompleted()) {
        await this.submissionService.completeSubmission(submissionId);
        this.isCompleted.set(true);
      }

      // Generate the result
      this.isGeneratingResult.set(true);

      await this.submissionService.generateResult(submissionId);

      // Navigate to the result page
      await this.router.navigate(['/result'], {
        queryParams: { submission: submissionId },
      });
    } catch (error) {
      console.error('Failed to complete test or generate result:', error);
      this.completionError.set(true);
    } finally {
      this.isCompleting.set(false);
      this.isGeneratingResult.set(false);
    }
  }
}
