import axios from "axios";
import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import { useSelector } from "react-redux";
import { StyleSheet, View } from "react-native";

export default function MovieDetails({ route }) {
    const { id } = route.params;
    const [movie, setMovie] = useState({});
    const myLang = useSelector((state) => state.langReducer.lang);
    const myTheme = useSelector((state) => state.themeReducer.theme);
    const backgroundColor = myTheme === "light" ? "#fff" : "#333333ff";

    useEffect(() => {
        const langCode = myLang === "AR" ? "ar-SA" : "en-US";
        axios
            .get(
                `https://api.themoviedb.org/3/movie/${id}?api_key=29cf44b93ca83bf48d9356395476f7ad&language=${langCode}`
            )
            .then((response) => {
                setMovie(response.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }, [myLang, id]);
    return (
        <View style={[styles.container, { backgroundColor }]}>

            <MovieCard
                isDetailsPage={true}
                id={movie.id}
                title={movie.title}
                content={movie.overview}
                poster={movie.poster_path}
                rating={movie.vote_average}
                votes={movie.vote_count}
                releaseDate={movie.release_date}
            />
        </View>
    )
}
const styles = StyleSheet.create({
    container: { flex: 1, alignItems: "center" },

});