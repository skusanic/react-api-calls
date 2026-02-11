import { useState, useEffect } from "react";

const usePost = (url) => {
  const [data, setData] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching post:", err);
        setIsLoading(false);
        setIsError(true);
      });
  }, [url]);

  return { data, isLoading, isError };
};

export default usePost;

// custom hook koji prima url kao argument i vraca data, isLoading i isError
