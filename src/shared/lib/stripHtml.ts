/**
 * Удаляет HTML-теги и нормализует пробелы.
 * Возвращает plain text (пустую строку, если на входе null/undefined).
 */
export function stripHtml(input: string | null | undefined): string {
  if (!input) return '';
  const doc = new DOMParser().parseFromString(input, 'text/html');
  return (doc.body.textContent ?? '').replace(/\s+/g, ' ').trim();
}
