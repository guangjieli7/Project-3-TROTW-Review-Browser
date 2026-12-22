import {useState, useEffect} from 'react'

function useFetch(url){
 const [data, setData] = useState(null);
 const [loading, setLoading] = useState(true);
 const [error, setError] = useState(null);
 const [retryCount, setRetryCount] = useState(0);

 useEffect(() => {
  setLoading(true);
  setError(null);
  fetch(url)
   .then((res) => {
    if (!res.ok) throw new Error(`Request failed: ${res.status}`);
    return res.json();
   })
   .then((json) => setData(json.reports))
   .catch((err) => setError(err.message))
   .finally(() => setLoading(false));
 }, [url, retryCount]);

 const retry = () => {setRetryCount((count) => count + 1)};

 return {data, loading, error, retry, retryCount};
}

export default useFetch