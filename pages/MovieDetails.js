import axios from "axios";
import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";

export default function MovieDetails({ route }) {
    const { id } = route.params;
    const [movie, setMovie] = useState({});
    useEffect(() => {
        // API CAL --Axios--
        axios.get(`https://api.themoviedb.org/3/movie/${id}?api_key=29cf44b93ca83bf48d9356395476f7ad`)
            .then((response) => {
                // console.log(response.data)
                setMovie(response.data)
            })
            .catch((error) => {
                console.log(error);
            })
    }, [id])
    return (
        <MovieCard
            // id={movie.id}
            title={movie.title}
            content={movie.overview}
            poster={movie.poster_path}
            rating={movie.vote_average}
            votes={movie.vote_count}
            releaseDate={movie.release_date}
        />

    )
}