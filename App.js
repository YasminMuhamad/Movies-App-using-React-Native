import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Provider, useSelector } from "react-redux";
import storeToolKit from "./Store/store";
import MoviesList from "./pages/MoviesList";
import MovieDetails from "./pages/MovieDetails";
import FavMovies from "./pages/FavMovies";
import { Icon } from "./components/Icon";
import SplashScreen from "./pages/SplashScreen";
import Camera from "./components/Camera";
import Settings from "./pages/Settings";

const RootStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const HomeStack = createNativeStackNavigator();

function HomeStackScreen() {
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false }}>
      <HomeStack.Screen name="MoviesList" component={MoviesList} />
      <HomeStack.Screen name="Details" component={MovieDetails} />
    </HomeStack.Navigator>
  );
}

function MainTabs() {
  const myContent = useSelector((state) => state.langReducer.content);
  const myTheme = useSelector((state) => state.themeReducer.theme);
  const isDark = myTheme === "dark";
  const backgroundColor = isDark ? "#121212" : "#fff";
  const textColor = isDark ? "#fff" : "#2e2e2eff";

  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor },
        headerTintColor: textColor,
        tabBarActiveTintColor: isDark ? "#FFD700" : "#1E90FF",
        tabBarInactiveTintColor: "gray",
        tabBarStyle: { backgroundColor },
      }}
    >
      <Tab.Screen
        name={"Home"}
        component={HomeStackScreen}
        options={{
          title: myContent.home,
          tabBarLabel: "",
          tabBarIcon: ({ color, size }) => (
            <Icon name="home-outline" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Favorites"
        component={FavMovies}
        options={{
          title: myContent.favorits,
          tabBarLabel: "",
          tabBarIcon: ({ color, size }) => (
            <Icon name="heart-outline" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Settings"
        component={Settings}
        options={{
          title: myContent.settings,
          tabBarLabel: "",
          tabBarIcon: ({ color, size }) => (
            <Icon name="settings" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

function AppContent() {
  return (
    <NavigationContainer>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        <RootStack.Screen name="Splash" component={SplashScreen} />
        <RootStack.Screen name="MainTabs" component={MainTabs} />
        <RootStack.Screen name="Details" component={MovieDetails} />
        <RootStack.Screen name="Camera" component={Camera} />
      </RootStack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <Provider store={storeToolKit}>
      <AppContent />
    </Provider>
  );
}