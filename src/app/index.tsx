import { useState } from 'react';
import { Button, FlatList, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { StatusBar } from 'expo-status-bar';

import GoalInput from '@/components/GoalInput';
import GoalItem from '@/components/GoalItem';

export default function Index() {
	const [modalIsVisible, setModalIsVisible] = useState<boolean>(false);
	const [courseGoals, setCourseGoals] = useState<string[]>([]);

	const openModal = () => {
		setModalIsVisible(true);
	};

	const closeModal = () => {
		setModalIsVisible(false);
	};

	const addGoal = (goalText: string) => {
		if (!goalText.trim().length) {
			return;
		}
		setCourseGoals((prevValue) => {
			if (prevValue.includes(goalText)) {
				alert('Goal already exists');
				return prevValue;
			}
			return [...prevValue, goalText];
		});
		closeModal();
	};

	const deleteGoal = (goalText: string) => {
		setCourseGoals((prevValue) =>
			prevValue.filter((item) => item !== goalText),
		);
	};

	return (
		<>
			<StatusBar style="light" />
			<SafeAreaView style={styles.mainContainer}>
				<Button title="Add New Goal" color="#a065ec" onPress={openModal} />
				{modalIsVisible && (
					<GoalInput
						modalIsVisible={modalIsVisible}
						addGoal={addGoal}
						closeModal={closeModal}
					/>
				)}
				<View style={styles.goalsContainer}>
					<FlatList
						data={courseGoals}
						keyExtractor={(item) => item.toLowerCase()}
						renderItem={({ item }) => (
							<GoalItem goal={item} onDeleteGoal={deleteGoal} />
						)}
						alwaysBounceVertical={false}
					/>
				</View>
			</SafeAreaView>
		</>
	);
}

const styles = StyleSheet.create({
	mainContainer: {
		flex: 1,
		paddingHorizontal: 16,
		backgroundColor: '#1e085a',
	},
	inputContainer: {
		flex: 1,
		flexDirection: 'row',
		justifyContent: 'center',
		alignItems: 'center',
		gap: 8,
		marginBottom: 24,
		borderBottomWidth: 1,
		borderBottomColor: '#cccccc',
	},
	textInput: {
		borderWidth: 1,
		borderColor: '#cccccc',
		width: '70%',
		padding: 8,
	},
	goalsContainer: {
		flex: 5,
	},
});
