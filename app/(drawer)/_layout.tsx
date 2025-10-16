import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import { DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { LinearGradient } from 'expo-linear-gradient';
import { Drawer } from 'expo-router/drawer';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Avatar, Divider, useTheme } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function CustomDrawerContent(props: any) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  
  return (
    <View style={[styles.drawerContainer, { backgroundColor: theme.colors.surface }]}>
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.primaryContainer]}
        style={[styles.header, { paddingTop: insets.top + 20 }]}
      >
        <View style={styles.headerContent}>
          <Avatar.Icon 
            size={60} 
            icon="temple-hindu" 
            style={{ backgroundColor: theme.colors.onPrimary }}
          />
          <View style={styles.headerText}>
            <Text style={[styles.appName, { color: theme.colors.onPrimary }]}>
              Yagya Bhagwan
            </Text>
            <Text style={[styles.appSubtitle, { color: theme.colors.onPrimary }]}>
              Live Yagna Ceremonies
            </Text>
          </View>
        </View>
      </LinearGradient>
      
      <DrawerContentScrollView {...props} style={styles.drawerContent}>
        <DrawerItemList {...props} />
      </DrawerContentScrollView>
      
      <View style={styles.footer}>
        <Divider style={{ marginBottom: 16 }} />
        <TouchableOpacity style={styles.footerItem}>
          <Ionicons name="settings-outline" size={20} color={theme.colors.onSurfaceVariant} />
          <Text style={[styles.footerText, { color: theme.colors.onSurfaceVariant }]}>
            Settings
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.footerItem}>
          <Ionicons name="help-circle-outline" size={20} color={theme.colors.onSurfaceVariant} />
          <Text style={[styles.footerText, { color: theme.colors.onSurfaceVariant }]}>
            Help & Support
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function DrawerLayout() {
  const colorScheme = useColorScheme();
  const theme = useTheme();

  return (
    <Drawer
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: theme.colors.primary,
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontFamily: 'Mukta_700Bold',
          fontSize: 20,
        },
        drawerStyle: {
          backgroundColor: theme.colors.surface,
        },
        drawerActiveTintColor: theme.colors.primary,
        drawerInactiveTintColor: theme.colors.onSurfaceVariant,
        drawerLabelStyle: {
          fontFamily: 'Mukta_600SemiBold',
          fontSize: 16,
        },
        drawerItemStyle: {
          borderRadius: 12,
          marginHorizontal: 8,
          marginVertical: 2,
        },
        drawerActiveBackgroundColor: theme.colors.primaryContainer,
      }}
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

const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerText: {
    marginLeft: 16,
    flex: 1,
  },
  appName: {
    fontSize: 20,
    fontFamily: 'Mukta_700Bold',
    marginBottom: 4,
  },
  appSubtitle: {
    fontSize: 14,
    fontFamily: 'Mukta_400Regular',
    opacity: 0.8,
  },
  drawerContent: {
    flex: 1,
  },
  footer: {
    padding: 20,
  },
  footerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  footerText: {
    marginLeft: 12,
    fontSize: 16,
    fontFamily: 'Mukta_400Regular',
  },
});