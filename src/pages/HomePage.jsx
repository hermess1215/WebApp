import Header from "../components/Header"
import Navi from "../components/Navi"
import News from "../components/News"
import { useState } from "react"

const HomePage = () => {
    const [category, setCategory] = useState('all'); // 기본 카테고리
    const [searchTerm, setSearchTerm] = useState(''); // 검색어 상태

    return (
        <>
            <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            <Navi activeCategory={category} onChangeCategory={setCategory} />
            <News category={category} searchTerm={searchTerm} />
        </>
    )
}

export default HomePage