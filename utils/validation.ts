export function validateTaskInput(input: { title: string; dueAt?: number; address?: string }) {
  const errors: Record<string, string> = {};
  if (!input.title || input.title.trim().length < 2) {
    errors.title = 'Название обязательно (минимум 2 символа).';
  }
  if (!input.dueAt) {
    errors.dueAt = 'Укажите дату и время выполнения.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}
