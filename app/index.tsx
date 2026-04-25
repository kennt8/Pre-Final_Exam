import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

type Cell = {
  isBomb: boolean;
  count: number;
};

export default function App() {
  const [rows, setRows] = useState<string>('12');
  const [cols, setCols] = useState<string>('12');
  const [bombs, setBombs] = useState<string>('5');
  const [grid, setGrid] = useState<Cell[][]>([]);


  const generateBoard = () => {
    const r = parseInt(rows) || 0;
    const c = parseInt(cols) || 0;
    const b = Math.min(parseInt(bombs) || 0, r * c);

    let newGrid: Cell[][] = Array.from({ length: r }, () =>
      Array.from({ length: c }, () => ({
        isBomb: false,
        count: 0,
      }))
    );

    let positions = Array.from({ length: r * c }, (_, i) => i);
    positions.sort(() => Math.random() - 0.5);

    for (let i = 0; i < b; i++) {
      const pos = positions[i];
      const row = Math.floor(pos / c);
      const col = pos % c;
      newGrid[row][col].isBomb = true;
    }

    const dirs = [
      [-1, -1], [-1, 0], [-1, 1],
      [0, -1],          [0, 1],
      [1, -1], [1, 0], [1, 1],
    ];

    for (let i = 0; i < r; i++) {
      for (let j = 0; j < c; j++) {
        if (newGrid[i][j].isBomb) continue;

        let count = 0;
        dirs.forEach(([dx, dy]) => {
          const ni = i + dx;
          const nj = j + dy;
          if (
            ni >= 0 && ni < r &&
            nj >= 0 && nj < c &&
            newGrid[ni][nj].isBomb
          ) {
            count++;
          }
        });

        newGrid[i][j].count = count;
      }
    }

    setGrid(newGrid);
  };

  const renderGrid = () => {
    return grid.map((row, i) => (
      <View key={i} style={styles.row}>
        {row.map((cell, j) => (
          <View key={j} style={styles.cell}>
            <Text style={styles.cellText}>
              {cell.isBomb ? '💣' : cell.count > 0 ? cell.count : ''}
            </Text>
          </View>
        ))}
      </View>
    ));
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>App</Text>

      {}
      <View style={styles.board}>{renderGrid()}</View>

      {}
      <Text style={styles.label}>Enter number of Row and Columns:</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={rows}
        onChangeText={setRows}
      />

      <Text style={styles.label}>Enter number of Bombs:</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={bombs}
        onChangeText={setBombs}
      />

      {}
      <TouchableOpacity style={styles.button} onPress={generateBoard}>
        <Text style={styles.buttonText}>REGENERATE</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingTop: 40,
    paddingBottom: 30,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 20,
    marginBottom: 10,
  },

  board: {
    backgroundColor: '#f2f2f2',
    padding: 6,
    borderRadius: 4,
    marginBottom: 20,
  },

  row: {
    flexDirection: 'row',
  },

  cell: {
    width: 22,
    height: 22,
    borderWidth: 0.5,
    borderColor: '#ccc',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },

  cellText: {
    fontSize: 12,
    color: '#333',
  },

  label: {
    alignSelf: 'flex-start',
    width: '80%',
    marginTop: 10,
    marginBottom: 5,
    fontSize: 13,
    color: '#444',
  },

  input: {
    width: '80%',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 4,
    backgroundColor: '#fafafa',
  },

  button: {
    marginTop: 15,
    width: '80%',
    backgroundColor: '#2d8cff',
    padding: 12,
    borderRadius: 4,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});