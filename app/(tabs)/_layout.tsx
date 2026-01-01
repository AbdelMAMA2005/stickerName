import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
export default function TabsLayout() {
  return (
    <Tabs
        screenOptions={
            {
                tabBarActiveTintColor: "#c75f5fff"
            }
        }
    >
      <Tabs.Screen 
        name="index" 
        options={{
          headerTitle: "StickerSmash",
          tabBarIcon:({focused, color})=> <Ionicons name={focused?'home-sharp':"home-outline"} 
          size={30} 
          color={color}
          /> 
        }}
      />
      <Tabs.Screen name="about" />
      <Tabs.Screen name="not-found" />
    
    </Tabs>
  );
}
