import { useState, useEffect } from 'react';

export const useFetch = <T>(fetchFn: (signal: AbortSignal) => Promise<T>) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const abortController = new AbortController();
    
    fetchFn(abortController.signal)
      .then(setData)
      .catch(err => err.name !== 'AbortError' && setError(err.message))
      .finally(() => setLoading(false));

    return () => abortController.abort();
  }, [fetchFn]);

  return { data, loading, error };
};