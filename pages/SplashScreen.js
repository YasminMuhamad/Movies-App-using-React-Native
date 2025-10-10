import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, View, Text, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

function SplashScreen() {
    const translateX = useRef(new Animated.Value(-150)).current;
    const translateY = useRef(new Animated.Value(100)).current;
    const opacity = useRef(new Animated.Value(0)).current;
    const navigator = useNavigation();

    useEffect(() => {
        Animated.timing(translateX, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: true,
        }).start();

        Animated.timing(translateY, {
            toValue: 0,
            duration: 1000,
            delay: 400,
            useNativeDriver: true,
        }).start();

        Animated.timing(opacity, {
            toValue: 1,
            duration: 1000,
            delay: 600,
            useNativeDriver: true,
        }).start();
    }, []);

    return (
        <View style={styles.container}>
            <View style={styles.row}>
                <Animated.Image
                    source={require("../assets/logo.png")}
                    style={[styles.image, { transform: [{ translateX }] }]}
                />
                <Animated.Text style={[styles.title, { opacity }]}>
                    MovieVerse
                </Animated.Text>
            </View>

            <Animated.View
                style={[styles.bottomSection, { transform: [{ translateY }] }]}
            >
                <Text style={styles.subtitle}>Welcome</Text>
                <Text style={styles.subtitle}>To the world of movies</Text>

                <TouchableOpacity
                    style={styles.button}
                    activeOpacity={0.8}
                    onPress={() => navigator.replace("MainTabs")}
                >
                    <Text style={styles.buttonText}>Get Started</Text>
                </TouchableOpacity>

            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f2f2f2",
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 24,
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 50,
    },
    image: {
        width: 90,
        height: 90,
        resizeMode: "contain",
        marginRight: 12,
    },
    title: {
        color: "#222",
        fontSize: 36,
        fontWeight: "700",
        letterSpacing: 1.2,
        textShadowColor: "rgba(0, 0, 0, 0.3)",
        textShadowOffset: { width: 2, height: 2 },
        textShadowRadius: 4,
    },
    bottomSection: {
        alignItems: "center",
    },
    subtitle: {
        color: "#333",
        fontSize: 20,
        fontWeight: "500",
        marginBottom: 6,
        textShadowColor: "rgba(0,0,0,0.2)",
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 2,
    },
    button: {
        marginTop: 30,
        backgroundColor: "#ffcb74",
        paddingVertical: 12,
        paddingHorizontal: 40,
        borderRadius: 25,
        elevation: 5, // shadow for Android
        shadowColor: "#000", // shadow for iOS
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
    },
    buttonText: {
        color: "#000",
        fontSize: 18,
        fontWeight: "700",
        letterSpacing: 1,
    },
});

export default SplashScreen;