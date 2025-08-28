import { View, Text, Button, FlatList } from "react-native";
import { useState } from "react";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../App";
import { v4 as uuidv4 } from "uuid"; // генерация id

type Props = NativeStackScreenProps<RootStackParamList, "Tasks">;

interface Task {
  id: string;
  title: string;
}

export default function TasksScreen({ navigation }: Props) {
  const [tasks, setTasks] = useState<Task[]>([
    { id: "1", title: "Пример задачи" },
  ]);

  const handleAddTask = (title: string) => {
    const newTask: Task = { id: uuidv4(), title };
    setTasks((prev) => [...prev, newTask]);
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Button
        title="Добавить задачу"
        onPress={() => navigation.navigate("AddTask", { onAddTask: handleAddTask })}
      />

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ padding: 10, borderBottomWidth: 1 }}>
            <Text>{item.title}</Text>
          </View>
        )}
      />
    </View>
  );
}
