
import { Injectable } from '@angular/core';
import { supabase } from '../core/supabase.client';

@Injectable({ providedIn: 'root' })
export class AuthService {
  async ensureSession(): Promise<string> {
    const { data, error } = await supabase.auth.getSession();

    if (error) throw error;

    if (data.session) {
      return data.session.user.id;
    }

    const { data: signInData, error: signInError } =
      await supabase.auth.signInAnonymously();

    if (signInError) throw signInError;

    if (!signInData.user) {
      throw new Error('Failed to create anonymous user.');
    }

    return signInData.user.id;
  }
}
