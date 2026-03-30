import { Ionicons } from '@expo/vector-icons';
import { DrawerActions } from '@react-navigation/native';
import { router, Stack, useNavigation } from 'expo-router';

export default function StackLayout() {
  const navigation = useNavigation();

  const onHeaderLeftClick = (canGoBack = false) => {
    if (canGoBack) {
      router.back();
      return;
    }
    navigation.dispatch(DrawerActions.toggleDrawer);
  };

  return (
    <Stack
      screenOptions={{
        headerShadowVisible: false,
        contentStyle: { backgroundColor: 'white' },
        /* headerShown: false, */
        headerLeft: ({ tintColor, canGoBack }) => (
          <Ionicons
            color={tintColor}
            size={28}
            name={canGoBack ? 'return-down-back-outline' : 'menu'}
            className="mr-2"
            onPress={() => onHeaderLeftClick(canGoBack)}
          />
        ),
      }}>
      <Stack.Screen
        name="home/index"
        options={{
          title: 'Home',
        }}
      />
      <Stack.Screen
        name="products/index"
        options={{
          title: 'Products',
        }}
      />
      <Stack.Screen
        name="profile/index"
        options={{
          title: 'Profile',
        }}
      />
      <Stack.Screen
        name="settings/index"
        options={{
          title: 'Settings',
        }}
      />
    </Stack>
  );
}
