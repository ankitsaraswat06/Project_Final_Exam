import { useEffect, useState } from "react";

function useMemes() {
  const [memes, setMemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchMemes() {
      try {
        const res = await fetch("https://api.imgflip.com/get_memes");
        const data = await res.json();
        if (data.success) setMemes(data.data.memes);
        else throw new Error("Failed to load memes");
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchMemes();
  }, []);

  return { memes, loading, error };
}

export default useMemes;