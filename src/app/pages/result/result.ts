import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';
import { TestSubmissionService } from '../../services/test-submission';

@Component({
  selector: 'app-result',
  imports: [RouterLink],
  templateUrl: './result.html',
  styleUrl: './result.css',
})
export class Result implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly authService = inject(AuthService);
  private readonly submissionService = inject(TestSubmissionService);

  readonly result = signal<string | null>(null);
  readonly isLoading = signal(true);
  readonly hasError = signal(false);

  async ngOnInit(): Promise<void> {
    try {
      const submissionId = this.route.snapshot.queryParamMap.get('submission');

      if (!submissionId) {
        throw new Error('Submission ID is missing.');
      }

      // Restore the anonymous authentication session
      await this.authService.ensureSession();

      // Retrieve the result from Supabase
      const personalityType =
        await this.submissionService.getResult(submissionId);

      this.result.set(personalityType);

    } catch (error) {
      console.error('Failed to retrieve personality result:', error);
      this.hasError.set(true);
    } finally {
      this.isLoading.set(false);
    }
  }
}