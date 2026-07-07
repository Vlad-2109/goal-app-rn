import { Tabs } from 'expo-router';
import {
	SafeAreaProvider,
	initialWindowMetrics,
} from 'react-native-safe-area-context';

export default function RootLayout() {
	return (
		<SafeAreaProvider initialMetrics={initialWindowMetrics}>
			<Tabs
				screenOptions={{ headerShown: false, tabBarStyle: { display: 'none' } }}
			>
				<Tabs.Screen
					name="index"
					options={{ title: 'Home', tabBarIcon: () => null }}
				/>
			</Tabs>
		</SafeAreaProvider>
	);
}
