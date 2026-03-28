import ListHeading from '@/components/ListHeading';
import SafeAreaView from '@/components/SafeAreaView';
import SubscriptionCard from '@/components/SubscriptionCard';
import UpcomingSubscriptionCard from '@/components/UpcomingSubscriptionCard';
import {
	HOME_BALANCE,
	HOME_SUBSCRIPTIONS,
	HOME_USER,
	UPCOMING_SUBSCRIPTIONS,
} from '@/constants/data';
import { icons } from '@/constants/icons';
import images from '@/constants/images';
import { formatCurrency, formatSubscriptionDateTime } from '@/lib/utils';
import { useState } from 'react';
import { FlatList, Image, Text, View } from 'react-native';

export default function App() {
	const [expandedSubscriptionId, setExpandedSubscriptionId] = useState<
		string | null
	>(null);

	return (
		<SafeAreaView className="flex-1 bg-background p-5">
			<FlatList
				data={HOME_SUBSCRIPTIONS}
				renderItem={({ item }) => (
					<SubscriptionCard
						{...item}
						expanded={expandedSubscriptionId === item.id}
						onPress={() =>
							setExpandedSubscriptionId((prev) =>
								prev === item.id ? null : item.id,
							)
						}
					/>
				)}
				ListHeaderComponent={() => (
					<>
						<View className="home-header">
							<View className="home-user">
								<Image source={images.avatar} className="home-avatar" />
								<Text className="home-user-name">{HOME_USER.name}</Text>
							</View>
							<Image source={icons.add} className="home-add-icon" />
						</View>

						<View className="home-balance-card">
							<Text className="home-balance-label">Balance</Text>
							<View className="home-balance-row">
								<Text className="home-balance-amount">
									{formatCurrency(HOME_BALANCE.amount)}
								</Text>
								<Text className="home-balance-date">
									{formatSubscriptionDateTime(HOME_BALANCE.nextRenewalDate)}
								</Text>
							</View>
						</View>

						<View>
							<ListHeading title="Upcoming" />
							<FlatList
								data={UPCOMING_SUBSCRIPTIONS}
								renderItem={({ item }) => (
									<UpcomingSubscriptionCard {...item} />
								)}
								keyExtractor={(item) => item.id}
								ListEmptyComponent={() => (
									<Text className="home-empty-state">
										No upcoming renewals yet.
									</Text>
								)}
								horizontal
								showsHorizontalScrollIndicator={false}
								scrollEventThrottle={16}
							/>
						</View>

						<ListHeading title="All Subscriptions" />
					</>
				)}
				keyExtractor={(item) => item.id}
				ListEmptyComponent={() => (
					<Text className="home-empty-state">No active subscriptions yet.</Text>
				)}
				initialNumToRender={5}
				scrollEventThrottle={16}
				ItemSeparatorComponent={() => <View className="h-5" />}
				showsVerticalScrollIndicator={false}
				contentContainerStyle={{ paddingBottom: 80 }}
			/>
		</SafeAreaView>
	);
}
