import { useState } from 'react';
import {
	Button,
	Image,
	Modal,
	StyleSheet,
	TextInput,
	View,
} from 'react-native';

type GoalInputProps = {
	modalIsVisible: boolean;
	addGoal: (goalText: string) => void;
	closeModal: () => void;
};

const GoalInput = ({ modalIsVisible, addGoal, closeModal }: GoalInputProps) => {
	const [goalText, setGoalText] = useState<string>('');

	const handleGoalInput = (enteredText: string) => {
		setGoalText(enteredText);
	};

	const handleAddGoal = () => {
		addGoal(goalText);
		setGoalText('');
	};

	return (
		<Modal visible={modalIsVisible} animationType="slide">
			<View style={styles.inputContainer}>
				<Image
					source={require('@/assets/images/goal.png')}
					style={styles.image}
				/>
				<TextInput
					value={goalText}
					onChangeText={handleGoalInput}
					placeholder="Yout course goal!"
					style={styles.textInput}
				/>
				<View style={styles.buttonContainer}>
					<View style={styles.button}>
						<Button title="Cancel" onPress={closeModal} color="#f31282" />
					</View>
					<View style={styles.button}>
						<Button title="Add Goal" onPress={handleAddGoal} color="#b180f0" />
					</View>
				</View>
			</View>
		</Modal>
	);
};

export default GoalInput;

const styles = StyleSheet.create({
	inputContainer: {
		flex: 1,
		flexDirection: 'column',
		justifyContent: 'center',
		alignItems: 'center',
		gap: 8,
		padding: 16,
		backgroundColor: '#311b6b',
	},
	image: {
		width: 100,
		height: 100,
		margin: 20,
	},
	textInput: {
		borderWidth: 1,
		borderColor: '#e4d0ff',
		backgroundColor: '#e4d0ff',
		color: '#120438',
		borderRadius: 6,
		width: '100%',
		padding: 16,
	},
	buttonContainer: {
		marginTop: 16,
		flexDirection: 'row',
		justifyContent: 'center',
		alignItems: 'center',
	},
	button: {
		width: '30%',
		marginHorizontal: 8,
	},
});
