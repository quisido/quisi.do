import { useLocation } from 'react-router';

export default function usePathname(): string {
  return useLocation().pathname;
}
