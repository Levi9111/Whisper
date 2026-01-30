import { useMutation, useQuery } from '@tanstack/react-query';

import { useApi } from '@/lib/axios';
import { User } from '@/types';

export const useAuthCallback = () => {
  const { apiWithAuth: api } = useApi();

  const result = useMutation({
    mutationFn: async () => {
      const { data } = await api<User>({
        method: 'POST',
        url: '/auth/callback',
      });

      return data;
    },
  });

  return result;
};

export const useCurrentUser = () => {
  const { apiWithAuth } = useApi();

  return useQuery({
    queryKey: ['currentUser'],
    queryFn: async () => {
      const { data } = await apiWithAuth<User>({
        method: 'GET',
        url: '/auth/me',
      });

      return data;
    },
  });
};
