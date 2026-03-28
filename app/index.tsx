import '@/global.css';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
	return (
		<SafeAreaView className="flex-1 items-center justify-center bg-white">
			<Text className="text-2xl font-bold text-gray-800">Hello, world!</Text>
		</SafeAreaView>
	);
}
