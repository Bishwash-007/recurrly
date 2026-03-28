import { Stack } from 'expo-router';
import { useFonts } from 'expo-font';
import { useEffect } from 'react';
import * as SplashScreen from 'expo-splash-screen';

import '../global.css';
import { StatusBar, View } from 'react-native';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
	const [fontsLoaded] = useFonts({
		'sans-light': require('../assets/fonts/PlusJakartaSans-Light.ttf'),
		'sans-regular': require('../assets/fonts/PlusJakartaSans-Regular.ttf'),
		'sans-medium': require('../assets/fonts/PlusJakartaSans-Medium.ttf'),
		'sans-semiBold': require('../assets/fonts/PlusJakartaSans-SemiBold.ttf'),
		'sans-bold': require('../assets/fonts/PlusJakartaSans-Bold.ttf'),
		'sans-extraBold': require('../assets/fonts/PlusJakartaSans-ExtraBold.ttf'),
	});

	useEffect(() => {
		if (fontsLoaded) {
			SplashScreen.hideAsync();
		}
	}, [fontsLoaded]);

	if (!fontsLoaded) return null;

	return (
		<View className="flex-1">
			<StatusBar barStyle="dark-content" />

			<Stack
				screenOptions={{
					headerShown: false,
				}}
			>
				<Stack.Screen name="(tabs)" />
				<Stack.Screen name="(auth)" />
			</Stack>
		</View>
	);
}
