import React, { useState, useEffect, useMemo } from "react";
import Header from "../components/Header";
import Short from "../components/Short";
import useShortsApi from "../api/ShortsApi";

const Shorts = () => {
  const topicIds = useMemo(() => [1, 2, 3, 4, 5], []);
  const { shortsData, loading, error } = useShortsApi(topicIds);
  const [currentIndex, setCurrentIndex] = useState(0);

  // 자동 스와이프
  useEffect(() => {
    if (shortsData.length === 0) return;
    const timer = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % shortsData.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [shortsData]);

  const handleNext = () => {
    if (shortsData.length > 0) setCurrentIndex(prev => (prev + 1) % shortsData.length);
  };
  const handlePrev = () => {
    if (shortsData.length > 0) setCurrentIndex(prev => (prev - 1 + shortsData.length) % shortsData.length);
  };

  return (
    <>
      <Header />

      {loading && <div style={{ position: "fixed", top: "50%", left: "50%", transform:"translate(-50%, -50%)", color:"#fff" }}>로딩 중...</div>}
      {error && <div style={{ position: "fixed", top: "50%", left: "50%", transform:"translate(-50%, -50%)", color:"red" }}>{error}</div>}

      {shortsData.length > 0 && <Short short={shortsData[currentIndex]} />}

      {/* 이전/다음 버튼 (테스트용) */}
      <button onClick={handlePrev} style={{ position: "fixed", top: "50%", left: 20, zIndex: 10, padding: 10, background:"#000", color:"#fff", borderRadius:5 }}>이전</button>
      <button onClick={handleNext} style={{ position: "fixed", top: "50%", right: 20, zIndex: 10, padding: 10, background:"#000", color:"#fff", borderRadius:5 }}>다음</button>
    </>
  );
};

export default Shorts;
