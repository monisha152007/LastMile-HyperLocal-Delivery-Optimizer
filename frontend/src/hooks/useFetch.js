import { useEffect, useState } from "react";

function useFetch(fetchFunction, dependencies = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;

    const execute = async () => {
      setLoading(true);
      setError(null);

      try {
        const result = await fetchFunction();

        if (mounted) {
          setData(result);
        }
      } catch (err) {
        if (mounted) {
          setError(err);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    execute();

    return () => {
      mounted = false;
    };
  }, dependencies);

  return {
    data,
    loading,
    error
  };
}

export default useFetch;