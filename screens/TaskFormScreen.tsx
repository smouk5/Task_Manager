import React, { useState } from 'react';
import { View, Platform } from 'react-native';
import { Appbar, Button, HelperText, TextInput } from 'react-native-paper';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useNavigation } from '@react-navigation/native';
import { useTasks } from '../store/TasksContext';
import { validateTaskInput } from '../utils/validation';
import { Task } from '../types';

function uuid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export default function TaskFormScreen() {
  const navigation = useNavigation();
  const { addTask } = useTasks();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState('');
  const [due, setDue] = useState<Date | undefined>(undefined);
  const [showDate, setShowDate] = useState(false);
  const [showTime, setShowTime] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSave = () => {
    const payload = { title, dueAt: due?.getTime(), address };
    const { valid, errors } = validateTaskInput(payload);
    setErrors(errors);
    if (!valid) return;

    const now = Date.now();
    const newTask: Task = {
      id: uuid(),
      title: title.trim(),
      description: description.trim() || undefined,
      address: address.trim() || undefined,
      dueAt: payload.dueAt!,
      status: 'pending',
      createdAt: now,
      updatedAt: now,
    };
    addTask(newTask);
    navigation.goBack();
  };

  const onPickDate = (_: any, selected?: Date) => {
    setShowDate(false);
    if (selected) {
      const dt = due ?? new Date();
      dt.setFullYear(selected.getFullYear(), selected.getMonth(), selected.getDate());
      setDue(new Date(dt));
      setTimeout(() => setShowTime(true), 100);
    }
  };

  const onPickTime = (_: any, selected?: Date) => {
    setShowTime(false);
    if (selected) {
      const dt = due ?? new Date();
      dt.setHours(selected.getHours(), selected.getMinutes(), 0, 0);
      setDue(new Date(dt));
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <Appbar.Header style={{ backgroundColor: 'transparent', elevation: 0 }}>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title="Новая задача" />
        <Appbar.Action icon="content-save" onPress={onSave} />
      </Appbar.Header>

      <View style={{ padding: 16 }}>
        <View
          style={{
            gap: 12,
            backgroundColor: 'rgba(255,255,255,0.92)',
            borderRadius: 12,
            padding: 12,
          }}
        >
          <TextInput
            label="Название"
            value={title}
            onChangeText={setTitle}
            mode="outlined"
            error={!!errors.title}
          />
          <HelperText type="error" visible={!!errors.title}>
            {errors.title}
          </HelperText>

          <TextInput
            label="Описание"
            value={description}
            onChangeText={setDescription}
            mode="outlined"
            multiline
            numberOfLines={3}
          />

          <View style={{ flexDirection: 'row', gap: 8 }}>
            <TextInput
              label="Дата и время"
              value={due ? due.toLocaleString() : ''}
              mode="outlined"
              style={{ flex: 1 }}
              editable={false}
              right={<TextInput.Icon icon="calendar" onPress={() => setShowDate(true)} />}
            />
            <Button
              mode="outlined"
              onPress={() => setShowDate(true)}
              style={{ alignSelf: 'center', height: 56, justifyContent: 'center' }}
            >
              Выбрать
            </Button>
          </View>
          <HelperText type="error" visible={!!errors.dueAt}>
            {errors.dueAt}
          </HelperText>

          <TextInput
            label="Адрес (введите вручную)"
            value={address}
            onChangeText={setAddress}
            mode="outlined"
          />

          <Button mode="contained" onPress={onSave}>
            Сохранить
          </Button>
        </View>
      </View>

      {showDate && (
        <DateTimePicker
          value={due ?? new Date()}
          mode="date"
          display={Platform.OS === 'ios' ? 'inline' : 'default'}
          onChange={onPickDate}
        />
      )}
      {showTime && (
        <DateTimePicker
          value={due ?? new Date()}
          mode="time"
          display="default"
          onChange={onPickTime}
        />
      )}
    </View>
  );
}
