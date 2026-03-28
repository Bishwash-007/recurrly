import { View, Text, Image } from 'react-native';
import React from 'react';
import { UpcomingSubscriptionCardProps } from '@/types/type';
    

const UpcomingSubscriptionCard: React.FC<UpcomingSubscriptionCardProps> = ({
	daysLeft,
	icon,
	name,
	price,
	currency,
}) => {
	return (
		<View className="upcoming-card">
			<View className="upcoming-row">
				<Image source={icon} className="upcoming-icon" />
				<View>
					<Text className="upcoming-price">{`$${price}`}</Text>
					<Text className="upcoming-meta">
						{daysLeft > 1 ? `${daysLeft} days left` : 'Last day'}
					</Text>
				</View>
			</View>
			<Text className="upcoming-name" numberOfLines={1} ellipsizeMode="tail">
				{name}
			</Text>
		</View>
	);
};

export default UpcomingSubscriptionCard;
