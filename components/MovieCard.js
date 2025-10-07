import { useNavigation } from "@react-navigation/native";
import { Button, Card, Text } from "react-native-paper";
import { StyleSheet } from "react-native";

export default function MovieCard(props) {
  const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";
  const navigator = useNavigation();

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

        {!props.id && (
          <>
            {props.rating && (
              <Text style={styles.info}>⭐ Rating: {props.rating}</Text>
            )}
            {props.votes && (
              <Text style={styles.info}>🗳 Votes: {props.votes}</Text>
            )}
            {props.releaseDate && (
              <Text style={styles.info}>
                📅 Release Date: {props.releaseDate}
              </Text>
            )}
          </>
        )}
      </Card.Content>

      <Card.Actions>
        {props.id && (
          <Button
            mode="contained"
            style={styles.button}
            onPress={() => navigator.navigate("Details", { id: props.id })}
          >
            {props.btnTitle}
          </Button>
        )}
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
  button: {
    marginLeft: "auto",
  },
});
