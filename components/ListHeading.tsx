import { View, Text, TouchableOpacity } from 'react-native';


interface ListHeadingProps {
	title?: string;
}

const ListHeading: React.FC<ListHeadingProps> = ({ title }) => {
	return (
		<View className="list-head">
			<Text className="list-title">{title || 'List Heading'}</Text>

			<TouchableOpacity className="list-action">
				<Text className="list-action-text">View All</Text>
			</TouchableOpacity>
		</View>
	);
};

export default ListHeading;
