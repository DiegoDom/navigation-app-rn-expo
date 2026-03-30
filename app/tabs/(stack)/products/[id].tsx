import { products } from '@/store/products.store';
import { Redirect, useLocalSearchParams, useNavigation } from 'expo-router';
import { useLayoutEffect } from 'react';
import { Text, View } from 'react-native';

const ProductScreen = () => {
  const { id } = useLocalSearchParams();

  const product = products.find((product) => product.id === id);
  const navigation = useNavigation();

  useLayoutEffect(() => {
    navigation.setOptions({
      title: product ? String(product.title) : 'Product not found',
    });
  }, [product, navigation]);

  if (!product) {
    return <Redirect href="/tabs/(stack)/products" />;
  }

  return (
    <View className="mt-2 px-5">
      <Text className="font-work-black text-2xl">{product.title}</Text>
      <Text className="font-work-medium text-xl">{product.description}</Text>
      <Text className="font-work-black text-2xl">{product.price}</Text>
    </View>
  );
};

export default ProductScreen;
