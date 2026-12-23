import { Injectable } from '@angular/core';
import { supabase } from '../core/supabase.client';

export interface SavedAnswer {
  question_id: number;
  answer_option_id: number;
}

export interface PersonalityResult {
  personality_code: string;
  title: string;
  description: string;
  strengths: string[];
  risks: string[];
  stress_response: string | null;
  development_steps: string[];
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

  async saveProgress(submissionId: string, questionPosition: number): Promise<void> {
    const { error } = await supabase.rpc('save_test_progress', {
      p_submission_id: submissionId,
      p_question_position: questionPosition,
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

  async getSavedProgress(submissionId: string): Promise<number> {
    const { data, error } = await supabase.rpc('get_test_progress', {
      p_submission_id: submissionId,
    });

    if (error) throw error;

    if (typeof data !== 'number') {
      throw new Error('Could not retrieve saved test progress.');
    }

    return data;
  }

  async completeSubmission(submissionId: string): Promise<void> {
    const { error } = await supabase.rpc('complete_test_submission', {
      p_submission_id: submissionId,
    });

    if (error) throw error;
  }

  async generateResult(submissionId: string): Promise<string> {
    const { data, error } = await supabase.rpc('generate_my_personality_result', {
      p_submission_id: submissionId,
    });

    if (error) throw error;

    if (typeof data !== 'string' || !data) {
      throw new Error('Could not generate personality result.');
    }

    return data;
  }

  async getResult(submissionId: string): Promise<PersonalityResult> {
    const { data, error } = await supabase.rpc('get_my_personality_result_details', {
      p_submission_id: submissionId,
    });

    if (error) throw error;

    if (!data || typeof data !== 'object') {
      throw new Error('Could not retrieve personality details.');
    }

    return data as PersonalityResult;
  }
}
