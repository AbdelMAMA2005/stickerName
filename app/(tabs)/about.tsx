import { View, Text,StyleSheet } from "react-native";

export default function About() {
  return (
    <View style={styles.container}>
      <Text     style={styles.container}>
          About screen
      </Text>

    </View>
  );
}

const styles= StyleSheet.create({
  container:{
      display: "flex",
      flex:1,
      justifyContent:"center",
      alignItems:"center",
      backgroundColor: "#684848c4"
  },
  text:{
    color: "white"
  }
});