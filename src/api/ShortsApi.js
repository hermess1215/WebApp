import { useState, useEffect } from 'react';

const useShortsApi = (topicIdsToLoad) => {
  const BASE_URL = 'http://3.34.184.29:8000';

  const [shortsData, setShortsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchWithRetry = async (url, topicId, maxAttempts = 5) => {
    const allResults = [];

    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        const data = await response.json();
        allResults.push(...(Array.isArray(data) ? data.map(d => ({ ...d, topic_id: topicId })) : [{ ...data, topic_id: topicId }] ));
        console.log(`Attempt ${attempt} 성공`);
      } catch (err) {
        console.log(`Attempt ${attempt} 실패: ${err.message}`);
      }
    }

    return allResults;
  };

  useEffect(() => {
    const fetchAllShorts = async () => {
      setLoading(true);
      setError(null);

      try {
        const results = await Promise.all(
          topicIdsToLoad.map(topicId => fetchWithRetry(`${BASE_URL}/shorts/${topicId}`, topicId))
        );
        const mergedData = results.flat();
        setShortsData(mergedData);
        if (mergedData.length === 0) setError("모든 쇼츠 데이터 로드 실패 또는 데이터 없음");
      } finally {
        setLoading(false);
      }
    };

    if (topicIdsToLoad.length > 0) fetchAllShorts();
  }, [topicIdsToLoad.join(",")]);

  return { shortsData, loading, error };
};

export default useShortsApi;
