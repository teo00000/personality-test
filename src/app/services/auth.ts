import { Injectable } from '@angular/core';
import { supabase } from '../core/supabase.client';

@Injectable({ providedIn: 'root' })
export class AuthService {
  async ensureSession(): Promise<void> {
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    if (data.session) return;

    const { error: signInError } = await supabase.auth.signInAnonymously();
    if (signInError) throw signInError;
  }
}
