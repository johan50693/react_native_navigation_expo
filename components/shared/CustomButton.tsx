
import { Pressable, PressableProps, Text } from "react-native";


interface CustomButtonProps extends PressableProps {
    children: string;
    color: 'primary' | 'secondary' | 'tertiary';
    variant?: 'contained' | 'text-only';
    className?: string;
}

const CustomButton = ({ 
    children, 
    color = 'primary', 
    onPress, 
    onLongPress, 
    variant = 'contained', 
    className 
}: CustomButtonProps) => {

    const btnColor = {
        primary: 'bg-primary',
        secondary: 'bg-secondary',
        tertiary: 'bg-tertiary'
    }[color];

    const textColor = {
        primary: 'text-primary',
        secondary: 'text-secondary',
        tertiary: 'text-tertiary'
    }[color];

    if(variant === 'text-only') {
        return (
            <Pressable className={`p-3 ${className}`}>
                <Text className={`text-center ${textColor} font-dancing-bold text-2xl`}>{children}</Text>
            </Pressable>
        )
    }

    return (
        <Pressable className={`p-3 rounded-md ${btnColor} active:opacity-80 ${className}`}
            onPress={onPress}
            onLongPress={onLongPress}
        >
            <Text className="text-white text-center font-dancing-bold text-2xl">{children}</Text>
        </Pressable>
    );
};

export default CustomButton;