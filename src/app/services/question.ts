import { Injectable, signal } from '@angular/core';
import { supabase } from '../core/supabase.client';
import { environment } from '../../environments/environment';
import { createClient } from '@supabase/supabase-js';

export interface AnswerOption {
  id: number;
  question_id: number;
  text: string;
  position: number;
}

export interface Question {
  id: number;
  text: string;
  position: number;
  answer_options: AnswerOption[];
}

@Injectable({
  providedIn: 'root',
})
export class QuestionService {
  private readonly questions = signal<Question[] | null>(null);

  async loadQuestions(): Promise<Question[]> {
    // Return cached questions if already loaded
    if (this.questions() !== null) {
      return this.questions()!;
    }

    const loadedQuestions = await this.getQuestions();

    // Store successfully loaded questions
    this.questions.set(loadedQuestions);

    return loadedQuestions;
  }

  private async getQuestions(): Promise<Question[]> {
    // Request questions from Supabase
    const [{ data: questions, error: questionsError }, { data: answers, error: answersError }] =
      await Promise.all([
        supabase
          .from('questions')
          .select('id, text, position')
          .eq('is_active', true)
          .order('position'),

        supabase.from('answer_options').select('id, question_id, text, position').order('position'),
      ]);

    if (questionsError) throw questionsError;
    if (answersError) throw answersError;

    // Attach answers to their corresponding questions
    return (questions ?? []).map((question) => ({
      ...question,

      answer_options: (answers ?? []).filter((answer) => answer.question_id === question.id),
    }));
  }
}
