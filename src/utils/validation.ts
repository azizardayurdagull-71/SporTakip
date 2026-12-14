import { ValidationResult } from '../types';

export function validateEmail(email: string): ValidationResult {
  const trimmed = email.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!trimmed) {
    return { isValid: false, error: 'E-posta adresi boş bırakılamaz.' };
  }
  if (!emailRegex.test(trimmed)) {
    return { isValid: false, error: 'Geçerli bir e-posta adresi girin.' };
  }
  return { isValid: true };
}

export function validatePassword(password: string): ValidationResult {
  if (password.length < 6) {
    return { isValid: false, error: 'Şifre en az 6 karakter olmalıdır.' };
  }
  return { isValid: true };
}

export function validateProgramForm(
  name: string,
  targetDay: string,
  exerciseName: string,
  sets: string,
  reps: string,
): ValidationResult {
  if (name.trim().length < 3) {
    return { isValid: false, error: 'Program adı en az 3 karakter olmalıdır.' };
  }
  if (!targetDay.trim()) {
    return { isValid: false, error: 'Hedef gün boş bırakılamaz (ör. Pazartesi).' };
  }
  if (!exerciseName.trim()) {
    return { isValid: false, error: 'En az bir hareket adı girmelisiniz.' };
  }
  const setNum = Number(sets);
  const repNum = Number(reps);
  if (isNaN(setNum) || setNum <= 0 || setNum > 20) {
    return { isValid: false, error: 'Set sayısı 1 ile 20 arasında olmalıdır.' };
  }
  if (isNaN(repNum) || repNum <= 0 || repNum > 100) {
    return { isValid: false, error: 'Tekrar sayısı 1 ile 100 arasında olmalıdır.' };
  }
  return { isValid: true };
}   