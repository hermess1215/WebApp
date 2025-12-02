import React from 'react';
import { Link } from "react-router-dom";
import Logo from '../assets/logo.png'

const styles = {
  headerContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '10px 20px',
    height: '80px',
  },
  logo: {
    width: '101px',
    height: '50px',
  },
  logoImage: {
    width: '100%',
    height: '100%',
  },
  searchBoxContainer: {
    flexGrow: 1,
    display: 'flex',
    alignItems: 'center',
    maxWidth: '400px',
    backgroundColor: '#f5f5f5',
    borderRadius: '4px',
    padding: '8px 15px',
    margin: '0 20px',
  },
  searchInput: {
    flexGrow: 1,
    border: 'none',
    outline: 'none',
    backgroundColor: 'transparent',
    fontSize: '16px',
    color: '#333',
  },
  clearButton: {
    cursor: 'pointer',
    color: '#aaa',
    fontSize: '20px',
    marginLeft: '10px',
  },
  shortsLink: {
    fontSize: '16px',
    color: '#333',
    textDecoration: 'none',
    cursor: 'pointer',
    paddingRight: '10px',
  },
};

// searchTerm과 setSearchTerm을 props로 받도록 수정
const Header = ({ searchTerm, setSearchTerm }) => {

  const handleClear = () => {
    setSearchTerm('');
  };

  return (
    <header style={styles.headerContainer}>
      {/* 로고 */}
      <div style={styles.logo}>
        <img src={Logo} alt="logo" style={styles.logoImage} />
      </div>

      {/* 검색창 */}
      <div style={styles.searchBoxContainer}>
        <input
          type="text"
          placeholder="검색어를 입력해주세요."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.searchInput}
        />
        {searchTerm && (
          <div style={styles.clearButton} onClick={handleClear}>
            <span style={{ fontSize: '18px' }}>&times;</span>
          </div>
        )}
      </div>

      {/* Shorts 링크 */}
      <Link to='/shorts'>쇼츠</Link>
    </header>
  );
};

export default Header;
