import { BrowserRouter, Route, Routes } from "react-router";
import { useEffect } from "react";
import MainLayout from "./layout/MainLayout";

import AdminLayout from "./layout/AdminLayout";

import { useDispatch } from "react-redux";
import { getNews, getSliders } from "./api/sliders";
import {
  About,
  Admin,
  AdminNews,
  AdminSlider,
  Confrensiya,
  Director,
  Directors,
  Fizika,
  HimiyaGlitserin,
  Home,
  Istoriya,
  Login,
  Loihaho,
  Muhosibot,
  Muovin,
  NanoTech,
  NewsPage,
  ShuroiOlimon,
  NotFound,
  NewsPageById,
} from "./pages";

function App() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getSliders());
    dispatch(getNews());
  }, []);
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="login" element={<Login />} />
        </Route>
        <Route path="/about/" element={<MainLayout />}>
          <Route index element={<About />} />
          <Route path="directors" element={<Directors />} />
          <Route path="tarih" element={<Istoriya />} />
        </Route>
        <Route path="/ilm/" element={<MainLayout />}>
          <Route index element={<About />} />
          <Route path="shuro" element={<ShuroiOlimon />} />
          <Route path="loihaho" element={<Loihaho />} />
          <Route path="confrensiyaho" element={<Confrensiya />} />
        </Route>
        <Route path="/rohbar/" element={<MainLayout />}>
          <Route index element={<About />} />
          <Route path="director" element={<Director />} />
          <Route path="muovin" element={<Muovin />} />
        </Route>
        <Route path="/ozmoishgoh/" element={<MainLayout />}>
          <Route index element={<About />} />
          <Route path="nanotech" element={<NanoTech />} />
          <Route path="fizika" element={<Fizika />} />
          <Route path="glitserin" element={<HimiyaGlitserin />} />
        </Route>
        <Route path="/shubaho/" element={<MainLayout />}>
          <Route path="muhosibot" element={<Muhosibot />} />
        </Route>
        <Route path="/news/" element={<MainLayout />}>
          <Route index element={<NewsPage />} />
          <Route path=":id" element={<NewsPageById />} />
        </Route>
        <Route path="/admin/" element={<AdminLayout />}>
          <Route index element={<Admin />} />
          <Route path="slider" element={<AdminSlider />} />
          <Route path="news" element={<AdminNews />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
