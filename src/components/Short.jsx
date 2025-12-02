import React from "react";
import { FaHeart, FaCommentDots, FaShare, FaBookmark } from "react-icons/fa";

const Short = ({ short }) => {
  if (!short) return (
    <div style={{
      width: "100%",
      height: "100vh",
      background: "#000",
      color: "#fff",
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    }}>
      로딩 중...
    </div>
  );

  return (
    <div style={{ position: "relative", width: "100%", height: "100vh", overflow: "hidden", backgroundColor: "#000" }}>
      {/* 배경 영상/이미지 */}
      <img
        src={short.image_url}
        alt={short.title}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />

      {/* 오른쪽 액션 버튼 (좋아요, 댓글, 공유, 저장) */}
      <div style={{
        position: "absolute",
        right: 10,
        bottom: 100,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 20,
        zIndex: 2
      }}>
        {[["좋아요", FaHeart, short.likes], ["댓글", FaCommentDots, short.comments], ["공유", FaShare, null], ["저장", FaBookmark, null]].map(([label, Icon, count], idx) => (
          <div key={idx} style={{ display: "flex", flexDirection: "column", alignItems: "center", color: "#fff" }}>
            <div style={{
              width: 50,
              height: 50,
              borderRadius: "50%",
              backgroundColor: "rgba(0,0,0,0.5)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              marginBottom: 5,
              cursor: "pointer"
            }}>
              <Icon size={24} />
            </div>
            {count !== null && <span style={{ fontSize: 12 }}>{count}</span>}
          </div>
        ))}
      </div>

      {/* 왼쪽 하단 텍스트 */}
      <div style={{
        position: "absolute",
        left: 10,
        bottom: 20,
        color: "#fff",
        maxWidth: "70%",
        zIndex: 2
      }}>
        <p style={{ fontWeight: "bold", fontSize: 16, marginBottom: 5 }}>{short.title}</p>
        <p style={{ fontSize: 14, lineHeight: 1.4, marginBottom: 5 }}>{short.script}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
          {short.hashtags?.map((tag, idx) => (
            <span key={idx} style={{ fontSize: 12, opacity: 0.8 }}>#{tag}</span>
          ))}
        </div>
      </div>

      {/* 스와이프 안내 텍스트 (중앙 아래) */}
      <div style={{
        position: "absolute",
        bottom: 50,
        left: "50%",
        transform: "translateX(-50%)",
        color: "#fff",
        fontSize: 12,
        opacity: 0.7
      }}>
        위/아래로 스와이프
      </div>
    </div>
  );
};

export default Short;
