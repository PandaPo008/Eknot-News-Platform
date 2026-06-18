import { formatDistanceToNow, format, isToday, isYesterday } from 'date-fns'

export function formatRelativeDate(dateString) {
  const date = new Date(dateString)
  
  if (isToday(date)) {
    return `Today at ${format(date, 'h:mm a')}`
  }
  
  if (isYesterday(date)) {
    return `Yesterday at ${format(date, 'h:mm a')}`
  }
  
  const distance = formatDistanceToNow(date, { addSuffix: true })
  return distance
}

export function formatFullDate(dateString) {
  const date = new Date(dateString)
  return format(date, 'MMMM d, yyyy \'at\' h:mm a')
}

export function formatShortDate(dateString) {
  const date = new Date(dateString)
  return format(date, 'MMM d, yyyy')
}
