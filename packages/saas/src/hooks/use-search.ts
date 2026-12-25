import { useLocation } from 'react-router';

export default function useSearch(): string {
  return useLocation().search;
}
