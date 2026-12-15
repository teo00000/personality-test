import { Injectable } from '@angular/core';
import { supabase } from '../core/supabase.client';

export interface SavedAnswer {
  question_id: number;
  answer_option_id: number;
}

@Injectable({
  providedIn: 'root',
})
export class TestSubmissionService {
  async getOrCreateSubmission(): Promise<string> {
    const { data, error } = await supabase.rpc('get_or_create_test_submission');

    if (error) throw error;

    if (!data) {
      throw new Error('Could not create or retrieve test submission.');
    }

    return data as string;
  }

  async saveAnswer(
    submissionId: string,
    questionId: number,
    answerOptionId: number,
  ): Promise<void> {
    const { error } = await supabase.rpc('save_test_answer', {
      p_submission_id: submissionId,
      p_question_id: questionId,
      p_answer_option_id: answerOptionId,
    });

    if (error) throw error;
  }

  async getSavedAnswers(submissionId: string): Promise<SavedAnswer[]> {
    const { data, error } = await supabase.rpc('get_test_answers', {
      p_submission_id: submissionId,
    });

    if (error) throw error;

    return (data ?? []) as SavedAnswer[];
  }
}
