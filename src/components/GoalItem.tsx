import { Pressable, StyleSheet, Text, View } from 'react-native';

type GoalItemProps = {
	goal: string;
	onDeleteGoal: (goalText: string) => void;
};

const GoalItem = ({ goal, onDeleteGoal }: GoalItemProps) => {
	return (
		<Pressable
			android_ripple={{ color: '#210644' }}
			onPress={() => onDeleteGoal(goal)}
			style={({ pressed }) => pressed && styles.pressedItem}
		>
			<View style={styles.goalItem}>
				<Text style={styles.goalText}>{goal}</Text>
			</View>
		</Pressable>
	);
};

export default GoalItem;

const styles = StyleSheet.create({
	goalItem: {
		margin: 8,
		borderRadius: 6,
		backgroundColor: '#5e08cc',
		padding: 8,
	},
	pressedItem: {
		opacity: 0.5,
	},
	goalText: {
		color: 'white',
	},
});
