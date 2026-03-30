import { CustomButton } from '@/components/shared/CustomButton';
import { Link } from 'expo-router';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const HomeScreen = () => {
  return (
    <SafeAreaView>
      <View className="flex flex-col gap-3 px-10">
        <Link href="/tabs/(stack)/products" asChild>
          <CustomButton>Products</CustomButton>
        </Link>
        <Link href="/tabs/(stack)/profile" asChild>
          <CustomButton variant="secondary">Profile</CustomButton>
        </Link>
        <Link href="/tabs/(stack)/settings" asChild>
          <CustomButton variant="tertiary">Settings</CustomButton>
        </Link>

        <Link href="/tabs/(stack)/products" asChild>
          <CustomButton variant="tertiary" outline>
            Products
          </CustomButton>
        </Link>
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;
