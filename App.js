import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import MoviesList from "./components/MoviesList";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import MovieDetails from "./pages/MovieDetails";
// import { createDrawerNavigator } from "@react-navigation/drawer";

export default function App() {
  const Tab = createBottomTabNavigator();
  const Stack = createNativeStackNavigator();
  // const Drawer = createDrawerNavigator();
  const MainStack = () => {
    return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="Movies" component={MoviesList}/>
      <Stack.Screen name="Details" component={MovieDetails}/>
    </Stack.Navigator>
    )
  }
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Home" component={MainStack}/>
      </Tab.Navigator>
      {/* <Drawer.Navigator>
        <Drawer.Screen name="Home" component={MainStack}/>
      </Drawer.Navigator> */}
    </NavigationContainer>
  );
}

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });
