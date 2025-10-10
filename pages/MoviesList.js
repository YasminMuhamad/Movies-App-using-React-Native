import axios from "axios";
import { useEffect, useState } from "react";
import { FlatList, TouchableOpacity, View } from "react-native";
import MovieCard from "../components/MovieCard";
import { useDispatch, useSelector } from "react-redux";
import { toggleLang, toggleTheme } from "../Store/store";

export default function MoviesList() {
  // Redux state
  const myLang = useSelector((state) => state.langReducer.lang);
  const myContent = useSelector((state) => state.langReducer.content);
  const myTheme = useSelector((state) => state.themeReducer.theme);
  const dispatch = useDispatch();

  // Theme setup
  const backgroundColor = myTheme === "light" ? "#fff" : "#121212";
  const textColor = myTheme === "light" ? "#000" : "#fff";
  const cardBg = myTheme === "light" ? "#f5f5f5" : "#1e1e1e";

  // Icons
  const iconName = myTheme === "light" ? "moon" : "sunny";
  const iconColor = myTheme === "light" ? "#2708b4ff" : "#FFD700";

  // Handlers
  const changeLang = () => dispatch(toggleLang());
  const changeTheme = () => dispatch(toggleTheme());

  // Movie list
  const [list, setList] = useState([]);

  useEffect(() => {
    const langCode = myLang === "AR" ? "ar-SA" : "en-US";
    axios
      .get(
        `https://api.themoviedb.org/3/movie/popular?api_key=29cf44b93ca83bf48d9356395476f7ad&language=${langCode}`
      )
      .then((response) => {
        setList(response.data.results);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [myLang]);

  return (
    <View style={{ flex: 1, backgroundColor, paddingHorizontal: 16, paddingTop: 10 }}>
      <FlatList
        data={list}
        showsVerticalScrollIndicator={false}
        keyExtractor={(movie) => movie.id.toString()}
        renderItem={({ item: movie }) => (
          <MovieCard
            id={movie.id}
            title={movie.title}
            content={movie.overview}
            btnTitle={myContent.btnShow}
            poster={movie.poster_path}
            textColor={textColor}
            backgroundColor={cardBg}
          />
        )}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
      />
    </View>
  );
}
