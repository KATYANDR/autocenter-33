/** Маленький помощник для склейки классов без зависимостей. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
