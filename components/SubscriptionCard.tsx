import { View, Text, Image, Pressable } from 'react-native';
import React from 'react';
import { SubscriptionCardProps } from '@/types/type';
import { clsx } from 'clsx';

const SubscriptionCard: React.FC<SubscriptionCardProps> = ({
	icon,
	name,
	plan,
	category,
	paymentMethod,
	status,
	startDate,
	price,
	currency,
	billing,
	renewalDate,
	expanded,
	onPress,
	onCancelPress,
	isCancelling,
}) => {
	return (
		<Pressable
			className={clsx('sub-card', expanded && 'sub-card-expanded')}
			onPress={onPress}
		>
			<View className="sub-head">
				<View className="sub-main">
					<Image source={icon} className="sub-icon" />

					<View className="sub-copy">
						<Text className="sub-name" numberOfLines={1}>
							{name}
						</Text>

						<Text className="sub-meta" numberOfLines={1} ellipsizeMode="tail">
							{category} {plan ? `- ${plan.trim()}` : ''}{' '}
							{paymentMethod ? `- ${paymentMethod}` : ''}{' '}
							{status ? `- ${status}` : ''}
						</Text>
					</View>
				</View>

				<View className="sub-price-box">
					<Text className="sub-price">{`$${price}`}</Text>
					<Text className="sub-billing">{billing}</Text>
				</View>
			</View>

			{expanded && (
				<View className="sub-bdy">
					<View className="sub-details">
						<View className="sub-row">
							<View className="sub-row-copy">
								<Text className="sub-label">Payment:</Text>
								<Text
									className="sub-value"
									numberOfLines={1}
									ellipsizeMode="tail"
								>
									{paymentMethod?.trim() || 'N/A'}
								</Text>
							</View>
						</View>
						<View className="sub-row">
							<View className="sub-row-copy">
								<Text className="sub-label">Category:</Text>
								<Text
									className="sub-value"
									numberOfLines={1}
									ellipsizeMode="tail"
								>
									{category?.trim() || 'N/A'}
								</Text>
							</View>
						</View>
						<View className="sub-row">
							<View className="sub-row-copy">
								<Text className="sub-label">Plan:</Text>
								<Text
									className="sub-value"
									numberOfLines={1}
									ellipsizeMode="tail"
								>
									{plan?.trim() || 'N/A'}
								</Text>
							</View>
						</View>
						<View className="sub-row">
							<View className="sub-row-copy">
								<Text className="sub-label">Status:</Text>
								<Text
									className="sub-value"
									numberOfLines={1}
									ellipsizeMode="tail"
								>
									{status?.trim() || 'N/A'}
								</Text>
							</View>
						</View>
						<View className="sub-row">
							<View className="sub-row-copy">
								<Text className="sub-label">Renewal Date:</Text>
								<Text
									className="sub-value"
									numberOfLines={1}
									ellipsizeMode="tail"
								>
									{renewalDate?.trim() || 'N/A'}
								</Text>
							</View>
						</View>
					</View>
				</View>
			)}
		</Pressable>
	);
};

export default SubscriptionCard;
