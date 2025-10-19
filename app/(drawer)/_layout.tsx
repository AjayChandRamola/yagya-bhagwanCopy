import { Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Drawer } from 'expo-router/drawer';
import { useTheme } from 'react-native-paper';

export default function DrawerLayout() {
  const theme = useTheme();

  return (
    <Drawer
      screenOptions={({ navigation }) => ({
        headerShown: true,
        headerStyle: { backgroundColor: theme.colors.primary },
        headerTintColor: '#fff',
        headerTitleStyle: { fontFamily: 'Mukta_700Bold', fontSize: 20 },
        drawerStyle: { backgroundColor: theme.colors.surface },
        drawerActiveTintColor: theme.colors.primary,
        drawerInactiveTintColor: theme.colors.onSurfaceVariant,
        drawerLabelStyle: { fontFamily: 'Mukta_600SemiBold', fontSize: 16 },
        drawerItemStyle: { borderRadius: 12, marginHorizontal: 8, marginVertical: 2 },
        drawerActiveBackgroundColor: theme.colors.primaryContainer,

        // 🔹 Add Drawer Toggle button here
        headerLeft: () => (
          <Pressable
            onPress={() => navigation.toggleDrawer()}
            style={{ marginLeft: 15 }}
          >
            <Ionicons name="menu" size={26} color="#fff" />
          </Pressable>
        ),
      })}
    >
      <Drawer.Screen
        name="index"
        options={{
          title: 'Live Yagna',
          drawerLabel: 'Live Yagna',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="videocam" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="about-yagna"
        options={{
          title: 'About Yagna',
          drawerLabel: 'About Yagna',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="information-circle" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="specific-yagna"
        options={{
          title: 'Yagna Schedule',
          drawerLabel: 'Yagna Schedule',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="calendar" size={size} color={color} />
          ),
        }}
      />
    </Drawer>
  );
}
