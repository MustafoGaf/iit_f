import { useSelector } from "react-redux";
import { useParams } from "react-router";
import useLocalStorage from "../hooks/useLocalstorage";
import { useEffect } from "react";

export default function NewsPageById() {
  const { id } = useParams();
  const [language, setLanguage] = useLocalStorage("language", "ru");
  const isUploy = useSelector((state) => state.news.isUploy);
  const news = useSelector((state) => state.news.data.data).filter(
    (n) => n.is_active == true && n.id == id
  )[0];

  console.log(language);
  useEffect(() => {}, [localStorage.getItem("language")]);

  useEffect(() => {}, [news]);
  if (!news && isUploy)
    return (
      <div className="news-page">
        <div className="not-found">
          <h1>Новость не найдена </h1>
          <p>Извините, запрашиваемая новость не существует или была удалена.</p>
        </div>
      </div>
    );
  if (!news && !isUploy)
    return (
      <div className="news-page">
        <div className="not-found">
          <h1>Загрузка...</h1>
        </div>
      </div>
    );
  return (
    <div className="news-page">
      <div className="news-container">
        <img className="news-hero" src={news.image} alt={news.title_ru} />
        <h1 className="news-title">
          {news["title_" + localStorage.getItem("language")]}
        </h1>
        <p className="news-date">{news.create_at}</p>
        <div className="news-description">
          {news["desc_" + localStorage.getItem("language")]}
        </div>
      </div>
    </div>
  );
}
