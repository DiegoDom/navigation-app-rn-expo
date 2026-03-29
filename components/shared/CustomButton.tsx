import { Pressable, type PressableProps, Text } from 'react-native';

interface Props extends PressableProps {
  children: string;
  variant?: 'primary' | 'secondary' | 'tertiary';
  outline?: boolean;
}

export const CustomButton = ({
  children,
  variant = 'primary',
  outline = false,
  onPress,
  onLongPress,
}: Props) => {
  const variantClass = {
    primary: 'bg-primary',
    secondary: 'bg-secondary ',
    tertiary: 'bg-tertiary ',
  }[variant];

  const textClass = outline
    ? {
        primary: 'text-primary',
        secondary: 'text-secondary ',
        tertiary: 'text-tertiary ',
      }[variant]
    : 'text-white';

  if (outline) {
    return (
      <Pressable className="p-3" onPress={onPress} onLongPress={onLongPress}>
        <Text className={`text-center font-work-medium text-xl ${textClass}`}>{children}</Text>
      </Pressable>
    );
  }

  return (
    <Pressable
      className={`rounded-md p-3 ${variantClass} active:opacity-80`}
      onPress={onPress}
      onLongPress={onLongPress}>
      <Text className={`text-center font-work-medium text-xl ${textClass}`}>{children}</Text>
    </Pressable>
  );
};
