import { View, Text } from "react-native";
import { Link } from "expo-router";

export default function NotFoundScreen() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Page introuvable</Text>
      <Link href="./(tabs)">Retour à l'accueil</Link>
    </View>
  );
}
