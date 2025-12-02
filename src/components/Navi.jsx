import React from 'react';

// 카테고리 목록 정의
const categories = [
  { name: '종합', id: 'all' },
  { name: '정치', id: 'politics' },
  { name: '경제', id: 'economy' },
  { name: '사회', id: 'society' },
  { name: '생활/문화', id: 'life-culture' },
  { name: '세계', id: 'world' },
  { name: 'IT/과학', id: 'it-science' },
];

// 기본적인 스타일 객체
const styles = {
  navContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '10px 0',
    borderBottom: '1px solid #eee',
    height: '40px',
  },
  tabItem: {
    padding: '0 15px 5px 15px',
    margin: '0 8px',
    fontSize: '16px',
    fontWeight: 'normal',
    color: '#555',
    cursor: 'pointer',
    position: 'relative',
    userSelect: 'none',
    transition: 'color 0.2s',
  },
  activeTab: {
    color: '#000',
    fontWeight: 'bold',
  },
  activeUnderline: {
    content: '""',
    position: 'absolute',
    bottom: '-2px',
    left: '15px',
    right: '15px',
    height: '3px',
    backgroundColor: '#A374DB',
    borderRadius: '2px',
  }
};

const Navi = ({ activeCategory, onChangeCategory }) => {
  // 클릭 시 부모에게 카테고리 변경 알림
  const handleTabClick = (id) => {
    onChangeCategory(id);
  };

  return (
    <nav style={styles.navContainer}>
      {categories.map((category) => (
        <div
          key={category.id}
          style={{
            ...styles.tabItem,
            ...(activeCategory === category.id ? styles.activeTab : {}),
          }}
          onClick={() => handleTabClick(category.id)}
        >
          {category.name}
          {activeCategory === category.id && (
            <div style={styles.activeUnderline}></div>
          )}
        </div>
      ))}
    </nav>
  );
};

export default Navi;
