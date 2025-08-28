import React from 'react';
import { Chip } from 'react-native-paper';
import { TaskStatus } from '../types';
import { colors } from '../theme/colors';

export default function StatusBadge({ status }: { status: TaskStatus }) {
  const map: Record<TaskStatus, { label: string; color: string }> = {
    pending: { label: 'Ожидает', color: colors.warning },
    in_progress: { label: 'Выполняется', color: '#5C6BC0' },
    done: { label: 'Завершена', color: colors.success },
    canceled: { label: 'Отменена', color: colors.danger },
  };
  return (
    <Chip compact selectedColor="#fff" style={{ backgroundColor: map[status].color }}>
      {map[status].label}
    </Chip>
  );
}
