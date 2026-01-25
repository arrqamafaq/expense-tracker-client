import { Result } from "@/core/utils/resultResponse";
import { useCallback, useEffect, useState } from "react";

// fetcher has to be a stable function (declared outside the component or useCallback)
const useFetch = <T>(fetcher: () => Promise<Result<T>>) => {
  const [result, setResult] = useState<Result<T> | null>(null);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let ignore = false;

    fetcher().then((res) => {
      if (!ignore) setResult(res);
    });

    return () => {
      ignore = true;
    };
  }, [fetcher, version]);

  // old data stays visible while the new one is loading
  const reload = useCallback(() => setVersion((v) => v + 1), []);

  return {
    data: result?.isSuccess ? result.data : null,
    error: result && !result.isSuccess ? result.problemDetails.title : null,
    isLoading: result === null,
    reload,
  };
};

export default useFetch;
