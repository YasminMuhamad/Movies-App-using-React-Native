import axios from "axios";
import { useEffect, useState } from "react"
import { FlatList, ScrollView, View } from "react-native";
import MovieCard from "./MovieCard";

export default function MoviesList() {
    const [list, setList] = useState([]);
    useEffect(() => {
        // API CAL --Axios--
        axios.get("https://api.themoviedb.org/3/movie/popular?api_key=29cf44b93ca83bf48d9356395476f7ad")
            .then((response) => {
                // console.log(response.data)
                setList(response.data.results)
            })
            .catch((error) => {
                console.log(error);
            })
    }, [])
    return (
        <>
            {/* {list.map((movie) => (
                //<Text key={movie.id}>{movie.title}</Text>
                <View key={movie.id}>
                    <MovieCard title={movie.title} content={movie.overview} btnTitle="Show" poster={movie.poster_path} path={`/show/${movie.id}`}/>
                </View>
            ))} */}
            <FlatList
                data={list}
                keyExtractor={(movie) => movie.id.toString()}
                // id={(movie) => movie.id}
                renderItem={({ item: movie }) => (
                    <MovieCard
                        id={movie.id}
                        title={movie.title}
                        content={movie.overview}
                        btnTitle="Show"
                        poster={movie.poster_path}
                    />
                )}
            />
        </>
    )
}