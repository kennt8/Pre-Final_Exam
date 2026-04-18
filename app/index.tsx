import React, { useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function App() {
  const [size, setSize] = useState(10);
  const [selected, setSelected] = useState<number | null>(null);
  const [neighbors, setNeighbors] = useState<number[]>([]);

  const generateGrid = () => {
    return Array.from({ length: size * size }, (_, i) => i);
  };

const handleSelect = (num: number) => {
    setSelected(num);
    const row = Math.floor(num / size);
    const col = num % size;

    const neighborOffsets = [
      [-1, -1], [-1, 0], [-1, 1],
      [0, -1],           [0, 1],
      [1, -1],  [1, 0],  [1, 1],
    ];

    const newNeighbors = neighborOffsets
      .map(([dr, dc]) => {
        const r = row + dr;
        const c = col + dc;
        if (r >= 0 && r < size && c >= 0 && c < size) {
          return r * size + c;
        }
        return null;
      })
      .filter((n) => n !== null);

    setNeighbors(newNeighbors);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pre-Final Exam Part 1</Text>
      <FlatList
        data={generateGrid()}
        numColumns={size}
        key={size}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.cell,
              selected === item && styles.selected,
              neighbors.includes(item) && styles.neighbor,
            ]}
            onPress={() => handleSelect(item)}
          >
            <Text style={styles.cellText}>{item}</Text>
          </TouchableOpacity>
        )}
      />
      <Text style={styles.info}>
        Selected = {selected !== null ? selected : "None"}
      </Text>
      <Text style={styles.info}>
         Nearby Grid: {neighbors.join(", ")}
      </Text>

      <Text style={styles.info}>
        Enter the number of Rows and Columns:
        
        </Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={String(size)}
        onChangeText={(text) => setSize(Number(text))}
      />
      <Button title="REGENERATE" onPress={() => setSelected(null)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, alignItems: 'center' },
  title: { fontSize: 20, marginBottom: 10 },
  cell: {
    width: 30,
    height: 30,
    margin: 2,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ddd',
  },
  cellText: { fontSize: 12 },
  selected: { backgroundColor: '#e1e4e1' },
  neighbor: { backgroundColor: '#d6d5d5' },
  info: { marginTop: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#333',
    padding: 5,
    marginTop: 10,
    width: 100,
    textAlign: 'center',
  },
});
