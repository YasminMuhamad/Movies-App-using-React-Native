import { View, FlatList, Text, StyleSheet } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import MovieCard from "../components/MovieCard";

export default function FavMovies() {
    const favList = useSelector((state) => state.favsReducer.favList);
    const myContent = useSelector((state) => state.langReducer.content);
    // Theme setup
    const myTheme = useSelector((state) => state.themeReducer.theme);
    const backgroundColor = myTheme === "light" ? "#fff" : "#121212";
    const textColor = myTheme === "light" ? "#000" : "#fff";
    // const cardBg = myTheme === "light" ? "#f5f5f5" : "#1e1e1e";
    return (
        <View style={[styles.container, {backgroundColor: backgroundColor}, {color: textColor}]}>
            {favList.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Text style={styles.emptyText}>{myContent.msgNoFavs}</Text>
                </View>
            ) : (
                <FlatList
                    data={favList}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                        <MovieCard
                            id={item.id}
                            title={item.title}
                            content={item.content}
                            poster={item.poster}
                            btnTitle={myContent.btnShow}
                        />
                    )}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    emptyContainer: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    emptyText: {
        fontSize: 18,
        color: "gray",
    },
});