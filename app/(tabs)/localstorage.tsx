import { View, ScrollView, Text } from "react-native";
import {
  Appbar,
  TextInput,
  Surface,
  Checkbox,
  List,
  Button,
  Portal,
  Dialog,
} from "react-native-paper";
import { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Todo = {
  id: string;
  title: string;
  completed: boolean;
};

export default function TodoPage() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);

  // edit state
  const [visible, setVisible] = useState(false);
  const [editText, setEditText] = useState("");
  const [selectedTodoId, setSelectedTodoId] = useState<string | null>(null);

  async function LoadTodo() {
    const storedTodos = await AsyncStorage.getItem("todos");
    if (storedTodos) {
      setTodos(JSON.parse(storedTodos));
    }
    setLoading(false);
  }

  useEffect(() => {
    LoadTodo();
  }, []);

  async function addTodo() {
    if (!input.trim()) return;

    const newTodo: Todo = {
      id: Math.random().toString(),
      title: input,
      completed: false,
    };

    const updatedTodos = [newTodo, ...todos];
    setTodos(updatedTodos);
    setInput("");

    await AsyncStorage.setItem("todos", JSON.stringify(updatedTodos));
  }

  async function deleteTodo(id: string) {
    const updatedTodos = todos.filter((todo) => todo.id !== id);
    setTodos(updatedTodos);
    await AsyncStorage.setItem("todos", JSON.stringify(updatedTodos));
  }

  async function toggleTodo(id: string) {
    const updatedTodos = todos.map((todo) =>
      todo.id === id
        ? { ...todo, completed: !todo.completed }
        : todo
    );

    setTodos(updatedTodos);
    await AsyncStorage.setItem("todos", JSON.stringify(updatedTodos));
  }

  function openEdit(todo: Todo) {
    setSelectedTodoId(todo.id);
    setEditText(todo.title);
    setVisible(true);
  }

  async function saveEdit() {
    if (!selectedTodoId) return;

    const updatedTodos = todos.map((todo) =>
      todo.id === selectedTodoId
        ? { ...todo, title: editText }
        : todo
    );

    setTodos(updatedTodos);
    await AsyncStorage.setItem("todos", JSON.stringify(updatedTodos));

    setVisible(false);
    setSelectedTodoId(null);
    setEditText("");
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => {}} />
        <Appbar.Content title="Todo" />
      </Appbar.Header>

      <View style={{ padding: 16, flex: 1 }}>
        <Surface style={{ padding: 16, borderRadius: 12, elevation: 4 }}>
          <TextInput
            label="New Todo"
            onChangeText={setInput}
            value={input}
            mode="outlined"
            right={<TextInput.Icon icon="plus" onPress={addTodo} />}
          />
        </Surface>

        <ScrollView style={{ marginTop: 16 }}>
          {todos.map((todo) => (
            <Surface
              key={todo.id}
              style={{
                marginBottom: 12,
                borderRadius: 8,
                elevation: 2,
              }}
            >
              <List.Item
                title={() => <Text>{todo.title}</Text>}
                left={() => (
                  <Checkbox
                    status={todo.completed ? "checked" : "unchecked"}
                    onPress={() => toggleTodo(todo.id)}
                  />
                )}
                right={() => (
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                    }}
                  >
                    <Button onPress={() => openEdit(todo)}>Edit</Button>
                    <Button
                      onPress={() => deleteTodo(todo.id)}
                      textColor="green"
                    >
                      Delete
                    </Button>
                  </View>
                )}
              />
            </Surface>
          ))}
        </ScrollView>
      </View>

      {/* Edit Popup */}
      <Portal>
        <Dialog visible={visible} onDismiss={() => setVisible(false)}>
          <Dialog.Title>Edit Todo</Dialog.Title>
          <Dialog.Content>
            <TextInput
              label="Todo Title"
              value={editText}
              onChangeText={setEditText}
              mode="outlined"
            />
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setVisible(false)}>Cancel</Button>
            <Button onPress={saveEdit}>Save</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </SafeAreaView>
  );
}
