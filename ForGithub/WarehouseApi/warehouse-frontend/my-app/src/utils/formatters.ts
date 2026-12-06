export const formatCurrency = (value: number) => new Intl.NumberFormat('uk-UA', { style: 'currency', currency: 'UAH', maximumFractionDigits: 2 }).format(value);
export const formatDate = (value: string) => new Intl.DateTimeFormat('uk-UA', { dateStyle: 'medium' }).format(new Date(value));
export const getErrorMessage = (error: unknown) => error instanceof Error ? error.message : 'Сталася невідома помилка';
