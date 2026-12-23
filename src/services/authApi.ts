import { supabase } from '@/services/supabase';

function toFriendlyAuthError(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes('invalid login')) return 'Wrong email or password.';
  if (lower.includes('already registered')) return 'An account with this email already exists.';
  if (lower.includes('password')) return 'Password must be at least 6 characters.';
  if (lower.includes('email')) return 'Please enter a valid email address.';
  return 'Something went wrong. Please try again.';
}

export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });
  if (error) throw new Error(toFriendlyAuthError(error.message));
  return data;
}

export async function signUp(email: string, password: string) {
  const { data, error } = await supabase.auth.signUp({
    email: email.trim(),
    password,
  });
  if (error) throw new Error(toFriendlyAuthError(error.message));
  return data;
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error('Could not sign out. Please try again.');
}