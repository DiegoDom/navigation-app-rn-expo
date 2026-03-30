import { products } from '@/store/products.store';
import { Link } from 'expo-router';
import { View, Text, FlatList, ListRenderItem } from 'react-native';

interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
}

const ProductsScreen = () => {
  const renderItem: ListRenderItem<Product> = ({ item }) => (
    <View className="py-2">
      <Text className="font-work-black text-2xl">{item.title}</Text>
      <Text className="font-work-light">{item.description}</Text>
      <View className="mt-2 flex flex-row justify-between">
        <Text className="font-work-medium">{item.price}</Text>
        <Link className="text-primary" href={`/tabs/(stack)/products/${item.id}`}>
          See details
        </Link>
      </View>
    </View>
  );

  return (
    <View className="flex flex-1 px-4">
      <FlatList
        data={products}
        keyExtractor={(product: Product) => product.id}
        renderItem={renderItem}></FlatList>
    </View>
  );
};

export default ProductsScreen;
