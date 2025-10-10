import React, { useRef, useState } from "react";
import { View, Button, StyleSheet, Image } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";

export default function Camera() {
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef(null);
  const [photo, setPhoto] = useState(null);
  const navigation = useNavigation();

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.centered}>
        <Button title="Allow Camera" onPress={requestPermission} />
      </View>
    );
  }

  const takePicture = async () => {
    if (cameraRef.current) {
      const photoData = await cameraRef.current.takePictureAsync();
      setPhoto(photoData.uri);
      await AsyncStorage.setItem("pic", photoData.uri);
      navigation.goBack(); // نرجع لصفحة الإعدادات بعد التصوير
    }
  };

  return (
    <View style={styles.container}>
      {photo && (
        <Image source={{ uri: photo }} style={styles.previewImage} />
      )}

      <CameraView ref={cameraRef} style={styles.camera} />

      <View style={styles.buttonContainer}>
        <Button title="Capture Photo" onPress={takePicture} color="#ffcb74" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  camera: { flex: 1 },
  previewImage: {
    position: "absolute",
    top: 40,
    alignSelf: "center",
    width: 150,
    height: 150,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#fff",
    zIndex: 2,
  },
  buttonContainer: {
    position: "absolute",
    bottom: 50,
    alignSelf: "center",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
