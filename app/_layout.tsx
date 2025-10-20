
import 'react-native-reanimated';

import { View, Image, StyleSheet } from "react-native";
import CustomStatusBar from "../components/status";
export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {


  return (
    <View style={styles.container}>

      <CustomStatusBar backgroundColor="#6200EE" barStyle="light-content" />


      <View style={styles.container1}>
        <Image
          source={require("../assets/images/logo.jpg")} //assets\images\logo.jpg
          style={styles.image}
        />
      </View>
    </View>


  );
}

const styles = StyleSheet.create({
  container: {
    height: 70,
    backgroundColor: "#6200EE",
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 24,
    color: "#fff",
    fontWeight: "bold",
  },
  container1: {
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    height: 70,
  },
  image: {
    width: 150,
    height: 50,
    resizeMode: "contain",
    marginTop: 10,
    marginBottom: 10,

  }
});