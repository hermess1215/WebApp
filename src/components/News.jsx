import React from 'react';
import useArticles from '../api/newsApi';

// API에서 오는 category 이름 → Navi id 매핑
const categoryMap = {
  '종합': 'all',
  '정치': 'politics',
  '경제': 'economy',
  '사회': 'society',
  '생활/문화': 'life-culture',
  '세계': 'world',
  'IT/과학': 'it-science',
};

const styles = {
  container: { padding: '20px', backgroundColor: '#fff', textAlign: 'center' },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    justifyContent: 'center',
    alignItems: 'stretch',
  },
  itemWrapper: {
    position: 'relative',
    cursor: 'pointer',
    overflow: 'hidden',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
    transition: 'transform 0.2s, box-shadow 0.2s',
    backgroundColor: '#fff',
  },
  image: {
    width: '100%',
    height: '180px',
    objectFit: 'cover',
    display: 'block',
    borderTopLeftRadius: '12px',
    borderTopRightRadius: '12px',
  },
  captionOverlay: {
    position: 'absolute',
    bottom: '0',
    left: '0',
    right: '0',
    backgroundColor: 'rgba(0,0,0,0.55)',
    color: '#fff',
    padding: '10px',
    fontSize: '14px',
    lineHeight: '1.4',
    textAlign: 'left',
    maxHeight: '60px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  expandedView: {
    margin: '20px auto',
    maxWidth: '800px',
    textAlign: 'left',
    padding: '20px',
    border: '1px solid #ddd',
    borderRadius: '8px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    backgroundColor: '#f9f9f9',
  },
  expandedImage: {
    width: '100%',
    height: 'auto',
    maxHeight: '450px',
    objectFit: 'cover',
    borderRadius: '6px',
    marginBottom: '15px',
  },
  expandedTitle: {
    fontSize: '28px',
    fontWeight: 'bold',
    marginBottom: '10px',
    color: '#333',
  },
  expandedContent: {
    fontSize: '16px',
    lineHeight: '1.6',
    color: '#555',
    whiteSpace: 'pre-wrap',
  },
  sourceButton: {
    width: '100%',
    marginTop: '15px',
    border: '1px solid #eee',
    display: 'inline-block',
    padding: '10px 15px',
    textDecoration: 'none',
    borderRadius: '4px',
    fontSize: '15px',
  }
};

// hover 효과
const handleMouseEnter = (e) => {
  e.currentTarget.style.transform = 'scale(1.02)';
  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
};

const handleMouseLeave = (e) => {
  e.currentTarget.style.transform = 'scale(1)';
  e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)';
};

const News = ({ category, searchTerm }) => {
  const { articles, loading, error } = useArticles();
  const [selectedArticle, setSelectedArticle] = React.useState(null);

  if (loading) return <p style={{ textAlign: 'center' }}>뉴스 로딩 중...</p>;
  if (error) return <p style={{ textAlign: 'center', color: 'red' }}>{error}</p>;

  // 카테고리 필터
  let filteredArticles = category === 'all'
    ? articles
    : articles.filter(a => categoryMap[a.category] === category);

  // 검색어 필터 (제목 + 내용)
  if (searchTerm) {
    const lowerSearch = searchTerm.toLowerCase();
    filteredArticles = filteredArticles.filter(
      a => (a.title && a.title.toLowerCase().includes(lowerSearch))
    );
  }

  // 선택된 기사 확대 뷰
  if (selectedArticle) {
    return (
      <div style={styles.container}>
        <div style={{ ...styles.expandedView, position: 'relative' }}>
          <button
            onClick={() => setSelectedArticle(null)}
            style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              background: 'transparent',
              border: 'none',
              fontSize: '24px',
              fontWeight: 'bold',
              cursor: 'pointer',
              color: '#555',
            }}
          >
            &times;
          </button>

          <h2 style={styles.expandedTitle}>{selectedArticle.title}</h2>

          {selectedArticle.category && (
            <p style={{ fontSize: '14px', color: '#555', marginBottom: '8px', display: 'flex', justifySelf: 'end' }}>
              카테고리: {selectedArticle.category}
            </p>
          )}

          {selectedArticle.reporter_name && (
            <p style={{ fontSize: '15px', color: '#777', marginBottom: '15px', display: 'flex', justifySelf: 'end' }}>
              기자: {selectedArticle.reporter_name}
            </p>
          )}

          <img
            src={selectedArticle.image_url}
            alt={selectedArticle.title}
            style={styles.expandedImage}
          />

          <p style={styles.expandedContent}>
            {selectedArticle.content || selectedArticle.body || '기사 내용이 제공되지 않았습니다.'}
          </p>

          {selectedArticle.url && (
            <a
              href={selectedArticle.url}
              target="_blank"
              rel="noopener noreferrer"
              style={styles.sourceButton}
            >
              원본 기사 보러가기
            </a>
          )}
        </div>
      </div>
    );
  }

  const handleArticleClick = (article) => {
    const articleWithContent = {
      ...article,
      content: article.content || article.body,
    };
    setSelectedArticle(articleWithContent);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div style={styles.container}>
      {filteredArticles.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#555', fontSize: '16px' }}>
          검색 결과가 없습니다.
        </p>
      ) : (
        <div style={styles.grid}>
          {filteredArticles.map((item) => (
            <div
              key={item.id}
              style={styles.itemWrapper}
              onClick={() => handleArticleClick(item)}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <img src={item.image_url} alt={item.title} style={styles.image} />
              <div style={styles.captionOverlay}>{item.title}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default News;
