import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Parse year from date string or return year directly
export function parseYear(dateString) {
  if (!dateString) return null;
  
  // If it's already just a year (e.g., "2023")
  if (/^\d{4}$/.test(dateString)) {
    return parseInt(dateString);
  }
  
  // If it's a date string (e.g., "2023-06")
  const year = dateString.split('-')[0];
  return parseInt(year);
}

// Format date range for display
export function formatDateRange(start, end) {
  const startYear = parseYear(start);
  const endYear = end === 'Present' ? 'Present' : parseYear(end);
  
  if (start.includes('-') && end !== 'Present' && end.includes('-')) {
    // Full date format
    return `${start} to ${end}`;
  }
  
  return `${startYear} - ${endYear}`;
}

// Calculate duration in years
export function calculateDuration(start, end) {
  const startYear = parseYear(start);
  const endYear = end === 'Present' || !end ? new Date().getFullYear() : parseYear(end);
  
  return endYear - startYear;
}
