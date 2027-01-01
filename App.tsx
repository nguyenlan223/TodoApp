import { useState } from "react";
import {
  Alert,
  Button,
  FlatList,
  Keyboard,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import FlexBox from "./components/flex.box";
export default function App() {
  interface iTodo {
    id: number;
    name: string;
  }
  function randomInterger(min: number, max: number) {
    return Math.floor(Math.random() * (max - min + 1) + min);
  }
  const handleAddTodo = () => {
    if (!todo) {
      Alert.alert("Thông báo", "Không được để trống!", [
        {
          text: "OK luôn",
          onPress: () => {
            console.log("Clicked");
          },
        },
      ]);
      return;
    }

    setListTodo([...listTodo, { id: randomInterger(2, 2000000), name: todo }]);
    setTodo("");
  };
  const handleChangeText = (value: string) => {
    setTodo(value);
  };
  const handleShowItem = (id: number) => {
    if (selectId === id) setSelectId(null);
    else setSelectId(id);
  };
  const handleRemoveTodo = (id: number) => {
    setListTodo(listTodo.filter((todo) => todo.id !== id));
  };
  let [listTodo, setListTodo] = useState<iTodo[]>([]);
  let [todo, setTodo] = useState("");
  let [selectId, setSelectId] = useState<number | null>(null);
  return (
    <TouchableWithoutFeedback
      onPress={() => {
        Keyboard.dismiss();
      }}
    >
      <View style={styles.container}>
        {/* header */}
        <Text style={styles.header}>Todo App</Text>
        {/* form */}
        <View style={styles.form}>
          <TextInput
            style={styles.todoInput}
            value={todo}
            placeholder="Works"
            onChangeText={handleChangeText}
          />
          <Button title="Add Todo" onPress={handleAddTodo}></Button>
        </View>
        {/* list todo */}
        <View style={styles.todo}>
          <FlatList
            data={listTodo}
            keyExtractor={(item) => item.id + ""}
            renderItem={({ item }) => (
              <Pressable
                onPress={() => handleShowItem(item.id)}
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Text style={styles.todoItem}>{item.name}</Text>
                {selectId === item.id && (
                  <Pressable
                    style={({ pressed }) => ({
                      borderWidth: 1,
                      borderColor: "red",
                      width: 20,
                      height: 20,
                      alignItems: "center",
                      opacity: pressed ? 0.5 : 1,
                    })}
                    onPress={() => handleRemoveTodo(item.id)}
                  >
                    <View>
                      <Text style={{ color: "red" }}>X</Text>
                    </View>
                  </Pressable>
                )}
              </Pressable>
            )}
          />
        </View>
      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 50,
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    backgroundColor: "yellow",
    paddingHorizontal: 20,
    textAlign: "center",
    fontSize: 40,
  },
  form: {},
  todo: {
    flex: 1,
  },
  todoInput: {
    borderBottomWidth: 1,
    borderBottomColor: "green",
    margin: 15,
    padding: 5,
  },
  body: {
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  todoItem: {
    fontSize: 30,
    borderWidth: 1,
    borderStyle: "dashed",
    marginBottom: 20,
    padding: 10,
    flex: 1,
    marginRight: 10,
  },
});
