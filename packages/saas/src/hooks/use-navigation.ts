import type { NavigateFunction } from 'react-router';
import { useNavigate } from 'react-router';

export default function useNavigation(): (route: string, method?: 'push' | 'replace') => void {
  const navigate: NavigateFunction = useNavigate();

  return (route: string, method: 'push' | 'replace' = 'push'): void => {
    void navigate(route, { replace: method === 'replace' });
  };
}
