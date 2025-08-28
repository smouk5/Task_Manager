import React, { useMemo } from 'react';
import { Alert, View } from 'react-native';
import { Appbar, Button, Card, Divider, Text } from 'react-native-paper';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useTasks } from '../store/TasksContext';
import { formatDateTime } from '../utils/format';
import StatusBadge from '../components/StatusBadge';
import { RootStackParamList } from '../navigation';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type Props = NativeStackScreenProps<RootStackParamList, 'TaskDetails'>;

export default function TaskDetailsScreen() {
  const navigation = useNavigation<Props['navigation']>();
  const route = useRoute<Props['route']>();
  const { state, setStatus, deleteTask } = useTasks();

  const task = useMemo(() => state.tasks.find(t => t.id === route.params.id), [state.tasks, route.params.id]);

  if (!task) {
    return (
      <View style={{ flex: 1 }}>
        <Appbar.Header style={{ backgroundColor: 'transparent', elevation: 0 }}>
          <Appbar.BackAction onPress={() => navigation.goBack()} />
          <Appbar.Content title="Задача" />
        </Appbar.Header>
        <View style={{ padding: 16 }}>
          <Text>Задача не найдена</Text>
        </View>
      </View>
    );
  }

  const confirmDelete = () =>
    Alert.alert('Удалить задачу', 'Вы уверены?', [
      { text: 'Отмена', style: 'cancel' },
      {
        text: 'Удалить',
        style: 'destructive',
        onPress: () => {
          deleteTask(task.id);
          navigation.goBack();
        },
      },
    ]);

  return (
    <View style={{ flex: 1 }}>
      <Appbar.Header style={{ backgroundColor: 'transparent', elevation: 0 }}>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="Задача" />
        <Appbar.Action icon="delete-outline" onPress={confirmDelete} />
      </Appbar.Header>

      <View style={{ padding: 12, gap: 12 }}>
        <Card style={{ backgroundColor: 'rgba(255,255,255,0.92)' }}>
          <Card.Title title={task.title} subtitle={`Создана: ${formatDateTime(task.createdAt)}`} />
          <Card.Content>
            <View style={{ marginBottom: 8 }}>
              <StatusBadge status={task.status} />
            </View>
            <Divider />
            <View style={{ marginTop: 8, gap: 6 }}>
              <Text variant="titleSmall">Срок выполнения</Text>
              <Text>{formatDateTime(task.dueAt)}</Text>
            </View>
            {task.address ? (
              <View style={{ marginTop: 8, gap: 6 }}>
                <Text variant="titleSmall">Адрес</Text>
                <Text>{task.address}</Text>
              </View>
            ) : null}
            {task.description ? (
              <View style={{ marginTop: 8, gap: 6 }}>
                <Text variant="titleSmall">Описание</Text>
                <Text>{task.description}</Text>
              </View>
            ) : null}
          </Card.Content>
        </Card>

        <Card style={{ backgroundColor: 'rgba(255,255,255,0.92)' }}>
          <Card.Content style={{ gap: 8 }}>
            <Text variant="titleMedium" style={{ marginBottom: 8 }}>
              Управление статусом
            </Text>
            <Button
              mode={task.status === 'in_progress' ? 'contained' : 'outlined'}
              onPress={() => setStatus(task.id, 'in_progress')}
            >
              Выполняется
            </Button>
            <Button
              mode={task.status === 'done' ? 'contained' : 'outlined'}
              onPress={() => setStatus(task.id, 'done')}
            >
              Завершена
            </Button>
            <Button
              mode={task.status === 'canceled' ? 'contained' : 'outlined'}
              onPress={() => setStatus(task.id, 'canceled')}
            >
              Отменена
            </Button>
          </Card.Content>
        </Card>
      </View>
    </View>
  );
}
