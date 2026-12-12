import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  Pressable,
  Switch,
  Alert,
  FlatList,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const FOODS = [
  { id: "1", name: "Adobo" },
  { id: "2", name: "Sinigang" },
  { id: "3", name: "Lechon" },
  { id: "4", name: "Halo-halo" },
  { id: "5", name: "Pancit" },
];

export default function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [password, setPassword] = useState("");
  const [bio, setBio] = useState("");
  const [count, setCount] = useState(0);
  const [darkMode, setDarkMode] = useState(false);

  const bg = darkMode ? "#111111" : "#ffffff";
  const fg = darkMode ? "#eeeeee" : "#222222";
  const inputBg = darkMode ? "#222222" : "#ffffff";
  const border = darkMode ? "#555555" : "#cccccc";

  const header = (
    <View style={styles.header}>
      <Text style={[styles.title, { color: fg }]}>Input Lab</Text>

      <Text style={[styles.label, { color: fg }]}>Your name</Text>
      <TextInput
        style={[styles.input, { backgroundColor: inputBg, color: fg, borderColor: border }]}
        value={name}
        onChangeText={setName}
        placeholder="e.g. Juan"
        placeholderTextColor="#888888"
      />
      <Text style={[styles.greeting, { color: fg }]}>
        Hello, {name}!
      </Text>

      <Text style={[styles.label, { color: fg }]}>Age (numeric keyboard)</Text>
      <TextInput
        style={[styles.input, { backgroundColor: inputBg, color: fg, borderColor: border }]}
        value={age}
        onChangeText={setAge}
        placeholder="e.g. 19"
        placeholderTextColor="#888888"
        keyboardType="numeric"
      />

      <Text style={[styles.label, { color: fg }]}>Password (secureTextEntry)</Text>
      <TextInput
        style={[styles.input, { backgroundColor: inputBg, color: fg, borderColor: border }]}
        value={password}
        onChangeText={setPassword}
        placeholder="Enter password"
        placeholderTextColor="#888888"
        secureTextEntry
      />

      <Text style={[styles.label, { color: fg }]}>Bio (multiline)</Text>
      <TextInput
        style={[styles.input, styles.multiline, { backgroundColor: inputBg, color: fg, borderColor: border }]}
        value={bio}
        onChangeText={setBio}
        placeholder="Tell us about yourself"
        placeholderTextColor="#888888"
        multiline
      />

      <Text style={[styles.label, { color: fg }]}>Counter</Text>
      <View style={styles.counterRow}>
        <Button title="-" onPress={() => setCount(count - 1)} />
        <Text style={[styles.count, { color: fg }]}>{count}</Text>
        <Button title="+" onPress={() => setCount(count + 1)} />
      </View>

      <Pressable
        onPress={() => setCount(0)}
        style={({ pressed }) => [
          styles.pressable,
          { backgroundColor: pressed ? "#e67e22" : "#333333" },
        ]}
      >
        <Text style={styles.pressableText}>Reset counter (Pressable)</Text>
      </Pressable>

      <View style={styles.switchRow}>
        <Text style={[styles.label, { color: fg }]}>Dark Mode</Text>
        <Switch value={darkMode} onValueChange={setDarkMode} />
      </View>

      <Button
        title="SHOW ALERT"
        onPress={() => Alert.alert("Hello!", "You pressed the alert button.", [{ text: "OK" }])}
      />

      <Text style={[styles.sectionTitle, { color: fg }]}>Favorite Foods</Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: bg }]}>
      <FlatList
        data={FOODS}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={header}
        renderItem={({ item, index }) => (
          <View style={[styles.foodItem, { backgroundColor: darkMode ? "#1e1e1e" : "#f2f2f2" }]}>
            <Text style={{ color: fg }}>
              {index + 1}. {item.name}
            </Text>
          </View>
        )}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  listContent: { padding: 16 },
  header: { marginBottom: 8 },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 12 },
  label: { fontSize: 13, marginTop: 12, marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 15,
  },
  multiline: { height: 70, textAlignVertical: "top" },
  greeting: { fontSize: 18, fontWeight: "bold", marginTop: 10 },
  counterRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 40,
    marginBottom: 12,
  },
  count: { fontSize: 28, fontWeight: "bold" },
  pressable: {
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 8,
  },
  pressableText: { color: "#ffffff", fontWeight: "bold" },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 8,
  },
  sectionTitle: { fontSize: 16, fontWeight: "bold", marginTop: 16, marginBottom: 8 },
  foodItem: { padding: 10, borderRadius: 6, marginBottom: 6 },
});
