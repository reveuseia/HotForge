import { Image, ImageStyle, View, ViewStyle } from 'react-native';
import React, {useEffect} from 'react';
import { useNavigation } from '@react-navigation/native';

const SplashScreen: React.FC = () => {
    const navigation = useNavigation<any>()
    useEffect(() => {
        const timer = setTimeout(() => {
            navigation.replace('WelcomeScreen') // ✅ ganti 'Login' dgn nama screen tujuanmu
        }, 3000) // ⏱️ 3 detik

        return () => clearTimeout(timer)
  }, [navigation])


    return (
        <View style={$container}>
            <Image 
                style={$image}
                source={require('assets/image/HotForgeIcon.png')}
            />
        </View>
    )
}

const $container: ViewStyle = {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  backgroundColor: '#fdead8', // biar ga putih transparan
}

const $image : ImageStyle = {
    width: 80,
    height: 80,
}