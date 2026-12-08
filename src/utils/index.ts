export { cn } from './tailwind'

export const dateRange = (dateFrom: string, dateTo?: string) =>
  dateTo ? `${dateFrom} - ${dateTo}` : dateFrom
