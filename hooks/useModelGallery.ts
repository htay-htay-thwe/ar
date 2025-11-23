import { useCallback, useEffect, useMemo, useState } from 'react';
import { fetchModels } from '@/services/modelService';
import { ModelAsset } from '@/types/models';

type Status = 'idle' | 'loading' | 'success' | 'error';

export const useModelGallery = () => {
  const [models, setModels] = useState<ModelAsset[]>([]);
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const performFetch = useCallback(async (signal?: AbortSignal) => {
    setStatus('loading');
    setErrorMessage(null);
    try {
      const result = await fetchModels(signal);
      setModels(result);
      setStatus('success');
    } catch (error) {
      if ((error as Error).name === 'CanceledError') {
        return;
      }
      setErrorMessage(
        error instanceof Error ? error.message : 'Unable to load models',
      );
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    performFetch(controller.signal);
    return () => controller.abort();
  }, [performFetch]);

  const refetch = useCallback(() => performFetch(), [performFetch]);

  const state = useMemo(
    () => ({
      models,
      status,
      isLoading: status === 'loading',
      isError: status === 'error',
      errorMessage,
      refetch,
    }),
    [models, status, errorMessage, refetch],
  );

  return state;
};
