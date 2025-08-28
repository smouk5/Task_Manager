import React, { useState } from 'react';
import { Alert, FlatList, View } from 'react-native';
import { Appbar, FAB, SegmentedButtons, Text } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useSortedTasks, useTasks } from '../store/TasksContext';
import TaskItem from '../components/TaskItem';
import { RootStackParamList } from '../navigation';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export default function TaskListScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const tasks = useSortedTasks();
  const { deleteTask, setSortBy, state } = useTasks();
  const [segment, setSegment] = useState(state.sortBy);

  const onDelete = (id: string) => {
    Alert.alert('Удалить задачу', 'Вы уверены?', [
      { text: 'Отмена', style: 'cancel' },
      { text: 'Удалить', style: 'destructive', onPress: () => deleteTask(id) },
    ]);
  };

  return (
    <View style={{ flex: 1 }}>
      <Appbar.Header style={{ backgroundColor: 'transparent', elevation: 0 }}>
        <Appbar.Content title="Задачи" />
        <Appbar.Action icon="plus" onPress={() => navigation.navigate('TaskForm', { mode: 'create' } as any)} />
      </Appbar.Header>

      <View style={{ paddingHorizontal: 12, paddingVertical: 8 }}>
        <SegmentedButtons
          value={segment}
          onValueChange={(v: any) => {
            setSegment(v);
            setSortBy(v);
          }}
          buttons={[
            { value: 'createdAt', label: 'По дате добавления' },
            { value: 'status', label: 'По статусу' },
          ]}
        />
      </View>

      {tasks.length === 0 ? (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <Text variant="titleMedium">Задач пока нет</Text>
          <Text style={{ opacity: 0.6, marginTop: 4 }}>Нажмите + чтобы добавить первую задачу</Text>
        </View>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TaskItem
              task={item}
              onPress={() => navigation.navigate('TaskDetails', { id: item.id })}
              onDelete={() => onDelete(item.id)}
            />
          )}
          contentContainerStyle={{ paddingBottom: 96 }}
        />
      )}

      <FAB
        icon="plus"
        style={{ position: 'absolute', bottom: 24, right: 24 }}
        onPress={() => navigation.navigate('TaskForm', { mode: 'create' } as any)}
      />
    </View>
  );
}
