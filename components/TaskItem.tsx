import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Card, Text, IconButton } from 'react-native-paper';
import { Task } from '../types';
import StatusBadge from './StatusBadge';
import { formatDateTime } from '../utils/format';
import { colors } from '../theme/colors';

export default function TaskItem({
  task,
  onPress,
  onDelete,
}: {
  task: Task;
  onPress: () => void;
  onDelete: () => void;
}) {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <Card style={styles.card} mode="elevated">
        <Card.Title
          title={task.title}
          titleVariant="titleMedium"
          right={() => <IconButton icon="delete-outline" onPress={onDelete} iconColor={colors.danger} />}
        />
        <Card.Content>
          <View style={styles.row}>
            <Text style={styles.label}>Срок:</Text>
            <Text>{formatDateTime(task.dueAt)}</Text>
          </View>
          {task.address ? (
            <View style={styles.row}>
              <Text style={styles.label}>Адрес:</Text>
              <Text numberOfLines={1} style={{ flex: 1 }}>{task.address}</Text>
            </View>
          ) : null}
          <View style={{ marginTop: 8 }}>
            <StatusBadge status={task.status} />
          </View>
        </Card.Content>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { marginHorizontal: 12, marginVertical: 6, backgroundColor: 'rgba(255,255,255,0.92)' },
  row: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  label: { color: colors.textMuted, marginRight: 6 },
});
