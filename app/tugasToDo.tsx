import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList } from "react-native";

export default function App() {
  const [itemName, setItemName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [todos, setTodos] = useState<any[]>([]);

  const addTodo = () => {
    if (itemName.trim() === "" || quantity.trim() === "") {
      alert("Nama barang dan quantity harus diisi");
      return;
    }

    const newTodo = {
      id: Date.now().toString(),
      name: itemName,
      qty: quantity,
      completed: false
    };

    setTodos([...todos, newTodo]);
    setItemName("");
    setQuantity("");
  };

  const toggleComplete = (id: string) => {
    const updated = todos.map((todo) =>
      todo.id === id
        ? { ...todo, completed: !todo.completed }
        : todo
    );

    setTodos(updated);
  };

  const deleteTodo = (id: string) => {
    const filtered = todos.filter((todo) => todo.id !== id);
    setTodos(filtered);
  };

  const renderItem = ({ item }: any) => (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 12,
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8,
        marginBottom: 10
      }}
    >
      <TouchableOpacity
        onPress={() => toggleComplete(item.id)}
        style={{ flex: 1 }}
      >
        <Text
          style={{
            fontSize: 16,
            textDecorationLine: item.completed ? "line-through" : "none",
            color: item.completed ? "gray" : "black"
          }}
        >
          {item.name} ({item.qty})
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => deleteTodo(item.id)}>
        <Text>Hapus</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View
      style={{
        flex: 1,
        padding: 20,
        marginTop: 50
      }}
    >
      <Text
        style={{
          fontSize: 22,
          fontWeight: "bold",
          marginBottom: 20
        }}
      >
        Catatan Belanja
      </Text>

      <TextInput
        placeholder="Nama barang"
        value={itemName}
        onChangeText={setItemName}
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          padding: 10,
          borderRadius: 6,
          marginBottom: 10
        }}
      />

      <TextInput
        placeholder="Quantity"
        value={quantity}
        onChangeText={setQuantity}
        keyboardType="numeric"
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          padding: 10,
          borderRadius: 6,
          marginBottom: 10
        }}
      />

      <TouchableOpacity
        onPress={addTodo}
        style={{
          backgroundColor: "#333",
          padding: 12,
          borderRadius: 6,
          alignItems: "center",
          marginBottom: 20
        }}
      >
        <Text style={{ color: "white" }}>Tambah</Text>
      </TouchableOpacity>

      <FlatList
        data={todos}
        keyExtractor={(item: any) => item.id}
        renderItem={renderItem}
      />
    </View>
  );
}