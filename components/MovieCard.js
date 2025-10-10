import { useNavigation } from "@react-navigation/native";
import { Button, Card, Text } from "react-native-paper";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { Icon } from "./Icon";
import { toggleFavs } from "../Store/store";
import { useDispatch, useSelector } from "react-redux";

export default function MovieCard(props) {
  const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";
  const navigator = useNavigation();
  const favList = useSelector((state) => state.favsReducer.favList);
  const myContent = useSelector((state) => state.langReducer.content);

  const isFav = favList.some((movie) => movie.id === props.id);
  const dispatch = useDispatch();

  const handleToggleFav = () => {
    const movieData = {
      id: props.id,
      title: props.title,
      content: props.content,
      poster: props.poster,
    };
    dispatch(toggleFavs(movieData));
  };

  return (
    <Card style={styles.card}>
      <Card.Cover
        source={{
          uri: props.poster
            ? IMAGE_BASE_URL + props.poster
            : "https://picsum.photos/700",
        }}
      />
      <Card.Title title={props.title} />
      <Card.Content>
        <Text variant="bodyMedium" numberOfLines={4}>
          {props.content}
        </Text>

        {props.isDetailsPage && (
          <>
            {props.rating && (
              <Text style={styles.info}>⭐ {myContent.rate}: {props.rating}</Text>
            )}
            {props.votes && (
              <Text style={styles.info}>🗳 {myContent.votes}: {props.votes}</Text>
            )}
            {props.releaseDate && (
              <Text style={styles.info}>
                📅 {myContent.release}: {props.releaseDate}
              </Text>
            )}
          </>
        )}
      </Card.Content>

      <Card.Actions style={styles.actions}>
        {!props.isDetailsPage && (
          <Button
            mode="contained"
            style={styles.button}
            onPress={() => navigator.navigate("Home", {
              screen: "Details",
              params: { id: props.id },
            })}
          >
            {props.btnTitle}
          </Button>
        )}
        <TouchableOpacity onPress={handleToggleFav} style={styles.heartBtn}>
          <Icon
            name={isFav ? "heart" : "heart-outline"}
            color={isFav ? "red" : "gray"}
          />
        </TouchableOpacity>
      </Card.Actions>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    margin: 10,
    borderRadius: 12,
    elevation: 4,
  },
  info: {
    marginTop: 4,
    fontSize: 14,
    color: "#555",
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    paddingBottom: 10,
  },
  button: {
    flex: 1,
    marginRight: 10,
  },
  heartBtn: {
    padding: 6,
    borderRadius: 50,
    backgroundColor: "#f0f0f0",
  },
});