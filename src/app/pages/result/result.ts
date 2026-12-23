import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';
import { PersonalityResult, TestSubmissionService } from '../../services/test-submission';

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

  readonly result = signal<PersonalityResult | null>(null);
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

      // Retrieve the complete personality description
      const personalityResult = await this.submissionService.getResult(submissionId);

      this.result.set(personalityResult);
    } catch (error) {
      console.error('Failed to retrieve personality result:', error);
      this.hasError.set(true);
    } finally {
      this.isLoading.set(false);
    }
  }
}
