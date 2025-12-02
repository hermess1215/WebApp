import React, { useState, useEffect } from 'react';

// API 설정
const BASE_URL = 'http://3.34.184.29:8000';
const ARTICLES_LIMIT = 30; // 최대 30개의 기사를 요청합니다.
const INITIAL_ITEM_COUNT = 6; // 초기 표시 아이템 개수 설정

// =================================================================
// 1. Shared Utility: fetchWithRetry (지수 백오프를 사용한 재시도)
// =================================================================

const fetchWithRetry = async (url, retries = 3) => {
    for (let i = 0; i < retries; i++) {
        try {
            const response = await fetch(url);
            if (!response.ok) {
                if (response.status >= 400 && response.status < 500) {
                    throw new Error(`Client error: ${response.status}`);
                }
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            if (i < retries - 1) {
                const delay = Math.pow(2, i) * 1000; // 1s, 2s, 4s...
                await new Promise(resolve => setTimeout(resolve, delay));
            } else {
                throw error;
            }
        }
    }
};

// =================================================================
// 2. Custom Hook: useArticles (API 데이터 가져오기 - N+1 구현)
// =================================================================

/**
 * Articles API에서 기사 목록을 가져오는 커스텀 훅
 * (요청에 따라, 목록 로드 후 각 기사의 상세 정보에서 image_url을 다시 가져옵니다.)
 */
const useArticles = () => {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchArticles = async () => {
            setLoading(true);
            setError(null);
            
            try {
                // 1단계: /articles 엔드포인트에서 기사 ID 목록 및 요약 정보 조회
                const listUrl = `${BASE_URL}/articles?limit=${ARTICLES_LIMIT}`;
                const summaryData = await fetchWithRetry(listUrl);
                
                // 2단계: 각 기사 ID에 대해 /articles/{article_id}를 호출하여 상세 정보 (image_url 포함) 가져오기
                const detailPromises = summaryData.map(async (item) => {
                    const detailUrl = `${BASE_URL}/articles/${item.article_id}`;
                    // 상세 호출은 목록 응답보다 더 느릴 수 있지만, Promise.all로 병렬 처리합니다.
                    const detail = await fetchWithRetry(detailUrl); 
                    
                    console.log(detail.image_url)
                    // 3단계: UI에 필요한 형태로 매핑 (image_url은 상세 응답에서 사용)
                    return {
                        id: detail.article_id,
                        title: detail.title,
                        press: detail.press,
                        reporter_name: detail.reporter_name,
                        category: detail.category,
                        body: detail.body,
                        url: detail.url,
                        image_url: detail.image_url // 상세 API 호출 결과에서 image_url 사용
                    };
                });

                const mappedData = await Promise.all(detailPromises);
                
                setArticles(mappedData.filter(item => item.image_url)); // 유효한 이미지가 있는 항목만 필터링
            } catch (err) {
                console.error("기사 목록 로드 실패:", err.message);
                setError(`기사 로드 중 오류 발생: ${err.message}`);
            } finally {
                setLoading(false);
            }
        };

        fetchArticles();
    }, []);

    return { articles, loading, error };
};

export default useArticles