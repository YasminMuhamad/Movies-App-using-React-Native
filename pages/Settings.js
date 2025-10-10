import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image, Switch } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import { toggleLang, toggleTheme } from "../Store/store";
import { Icon } from "../components/Icon";

export default function Settings() {
  const myLang = useSelector((state) => state.langReducer.lang);
  const myContent = useSelector((state) => state.langReducer.content);
  const myTheme = useSelector((state) => state.themeReducer.theme);
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const backgroundColor = myTheme === "light" ? "#fff" : "#121212";
  const textColor = myTheme === "light" ? "#000" : "#fff";
  const cardBg = myTheme === "light" ? "#f5f5f5" : "#1e1e1e";

  const [photo, setPhoto] = useState(null);

  useEffect(() => {
    const loadPhoto = async () => {
      const storedPhoto = await AsyncStorage.getItem("pic");
      if (storedPhoto) setPhoto(storedPhoto);
    };
    const focusListener = navigation.addListener("focus", loadPhoto);
    return focusListener;
  }, [navigation]);

  const changeLang = () => dispatch(toggleLang());
  const changeTheme = () => dispatch(toggleTheme());

  return (
    <View style={[styles.container, { backgroundColor }]}>
      <View style={styles.photoContainer}>
        {photo ? (
          <Image source={{ uri: photo }} style={styles.profilePic} />
        ) : (
          <View style={[styles.profilePic, { backgroundColor: "#ccc" }]} />
        )}
        <TouchableOpacity
          onPress={() => navigation.navigate("Camera")}
          style={styles.changeBtn}
        >
          <Text style={{ color: "#000", fontWeight: "600" }}>{myContent.change} {myContent.pic}</Text>
        </TouchableOpacity>
      </View>

      <Text style={[styles.welcomeText, { color: textColor }]}>{myContent.welcome}!</Text>

      <View style={styles.settingsContainer}>
        <View style={[styles.settingCard, { backgroundColor: cardBg }]}>
          <View style={styles.settingInfo}>
            <Icon name="language-outline" size={24} color={textColor} />
            <Text style={[styles.settingText, { color: textColor }]}>
              {myContent.lang}: {myContent.lg}
            </Text>
          </View>
          <TouchableOpacity onPress={changeLang}>
            <Text style={{ color: "#007AFF", fontWeight: "600" }}>
              {myContent.change}
            </Text>
          </TouchableOpacity>
        </View>

        <View style={[styles.settingCard, { backgroundColor: cardBg }]}>
          <View style={styles.settingInfo}>
            <Icon
              name={myTheme === "light" ? "moon-outline" : "sunny-outline"}
              size={24}
              color={textColor}
            />
            <Text style={[styles.settingText, { color: textColor }]}>
              {myTheme === "light" ? myContent.lightMode : myContent.darkMode}
            </Text>
          </View>
          <Switch
            value={myTheme === "dark"}
            onValueChange={changeTheme}
            thumbColor={myTheme === "dark" ? "#FFD700" : "#2708b4ff"}
            trackColor={{ false: "#999", true: "#555" }}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", paddingTop: 60 },
  photoContainer: { alignItems: "center", marginBottom: 20 },
  profilePic: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: "#ffcb74",
  },
  changeBtn: {
    marginTop: 10,
    backgroundColor: "#ffcb74",
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 30,
  },
  settingsContainer: { width: "90%" },
  settingCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },
  settingInfo: { flexDirection: "row", alignItems: "center", gap: 10 },
  settingText: { fontSize: 16, fontWeight: "500" },
});
