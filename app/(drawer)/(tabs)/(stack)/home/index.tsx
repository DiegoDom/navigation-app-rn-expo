import { CustomButton } from '@/components/shared/CustomButton';
import { DrawerActions } from '@react-navigation/native';
import { Link, useNavigation } from 'expo-router';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const HomeScreen = () => {
  const navigation = useNavigation();

  const onToggleDrawer = () => {
    navigation.dispatch(DrawerActions.toggleDrawer);
  };

  return (
    <SafeAreaView>
      <View className="flex flex-col gap-3 px-10">
        <Link href="/products" asChild>
          <CustomButton>Products</CustomButton>
        </Link>
        <Link href="/profile" asChild>
          <CustomButton variant="secondary">Profile</CustomButton>
        </Link>
        <Link href="/settings" asChild>
          <CustomButton variant="tertiary">Settings</CustomButton>
        </Link>

        <Link href="/products" asChild>
          <CustomButton variant="tertiary" outline>
            Products
          </CustomButton>
        </Link>

        <CustomButton onPress={onToggleDrawer}>Open menu</CustomButton>
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;
