import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Button,
  TextInput,
} from 'react-native';

const LoopsDemo = () => {
  const [loopCount, setLoopCount] = useState(5);
  const [demonstrationLogs, setDemonstrationLogs] = useState<string[]>([
    '🎯 Loops Demo - Learn different loop techniques',
  ]);

  // For Loop Example
  const demonstrateForLoop = () => {
    const logs: string[] = ['🔄 FOR LOOP:'];
    for (let i = 0; i < loopCount; i++) {
      logs.push(`  Iteration ${i + 1}: i = ${i}`);
    }
    setDemonstrationLogs([...logs, ...demonstrationLogs]);
  };

  // While Loop Example
  const demonstrateWhileLoop = () => {
    const logs: string[] = ['🔁 WHILE LOOP:'];
    let i = 0;
    while (i < loopCount) {
      logs.push(`  Iteration ${i + 1}: i = ${i}`);
      i++;
    }
    setDemonstrationLogs([...logs, ...demonstrationLogs]);
  };

  // Map Loop Example
  const demonstrateMapLoop = () => {
    const array = Array.from({ length: loopCount }, (_, i) => i);
    const logs: string[] = [
      '📍 MAP LOOP:',
      ...array.map((num, index) => `  Item ${index + 1}: value = ${num}`),
    ];
    setDemonstrationLogs([...logs, ...demonstrationLogs]);
  };

  // forEach Loop Example
  const demonstrateForEachLoop = () => {
    const logs: string[] = ['🔸 FOREACH LOOP:'];
    Array.from({ length: loopCount }).forEach((_, index) => {
      logs.push(`  Item ${index + 1}: index = ${index}`);
    });
    setDemonstrationLogs([...logs, ...demonstrationLogs]);
  };

  // Object.entries Loop Example
  const demonstrateObjectLoop = () => {
    const user = {
      name: 'John Doe',
      email: 'john@example.com',
      age: 30,
      city: 'New York',
    };
    const logs: string[] = ['🔑 OBJECT.ENTRIES LOOP:'];
    Object.entries(user).forEach(([key, value]) => {
      logs.push(`  ${key}: ${value}`);
    });
    setDemonstrationLogs([...logs, ...demonstrationLogs]);
  };

  // Filter Loop Example
  const demonstrateFilterLoop = () => {
    const numbers = Array.from({ length: loopCount }, (_, i) => i + 1);
    const evens = numbers.filter(num => num % 2 === 0);
    const logs: string[] = [
      '🔍 FILTER LOOP:',
      `  Numbers: ${numbers.join(', ')}`,
      `  Even numbers: ${evens.join(', ')}`,
    ];
    setDemonstrationLogs([...logs, ...demonstrationLogs]);
  };

  // Reduce Loop Example
  const demonstrateReduceLoop = () => {
    const numbers = Array.from({ length: loopCount }, (_, i) => i + 1);
    const sum = numbers.reduce((acc, num) => acc + num, 0);
    const product = numbers.reduce((acc, num) => acc * num, 1);
    const logs: string[] = [
      '➕ REDUCE LOOP:',
      `  Numbers: ${numbers.join(', ')}`,
      `  Sum: ${sum}`,
      `  Product: ${product}`,
    ];
    setDemonstrationLogs([...logs, ...demonstrationLogs]);
  };

  // Find Loop Example
  const demonstrateFindLoop = () => {
    const numbers = Array.from({ length: loopCount }, (_, i) => i + 1);
    const firstEven = numbers.find(num => num % 2 === 0);
    const allEvens = numbers.filter(num => num % 2 === 0);
    const logs: string[] = [
      '🔎 FIND LOOP:',
      `  Numbers: ${numbers.join(', ')}`,
      `  First even: ${firstEven}`,
      `  All evens: ${allEvens.join(', ')}`,
    ];
    setDemonstrationLogs([...logs, ...demonstrationLogs]);
  };

  const clearLogs = () => {
    setDemonstrationLogs(['🎯 Loops Demo - Learn different loop techniques']);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.sectionTitle}>🔄 Loops & Array Methods Demo</Text>

      {/* Loop Count Input */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Loop Count: {loopCount}</Text>
        <View style={styles.sliderContainer}>
          <Button title="−" onPress={() => setLoopCount(Math.max(1, loopCount - 1))} />
          <Text style={styles.loopCountDisplay}>{loopCount}</Text>
          <Button title="+" onPress={() => setLoopCount(loopCount + 1)} />
        </View>
      </View>

      {/* Loop Examples */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>🔄 Basic Loops</Text>
        <View style={styles.buttonGrid}>
          <Button title="For Loop" onPress={demonstrateForLoop} color="#FF6B6B" />
          <Button title="While Loop" onPress={demonstrateWhileLoop} color="#4ECDC4" />
          <Button title="Map Loop" onPress={demonstrateMapLoop} color="#45B7D1" />
          <Button title="ForEach" onPress={demonstrateForEachLoop} color="#FFA07A" />
        </View>
      </View>

      {/* Advanced Array Methods */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>📍 Array Methods</Text>
        <View style={styles.buttonGrid}>
          <Button title="Object Loop" onPress={demonstrateObjectLoop} color="#98D8C8" />
          <Button title="Filter" onPress={demonstrateFilterLoop} color="#F7DC6F" />
          <Button title="Reduce" onPress={demonstrateReduceLoop} color="#BB8FCE" />
          <Button title="Find" onPress={demonstrateFindLoop} color="#85C1E2" />
        </View>
      </View>

      {/* Logs Display */}
      <View style={styles.logsCard}>
        <View style={styles.logsHeader}>
          <Text style={styles.cardTitle}>📝 Logs ({demonstrationLogs.length})</Text>
          <Button title="Clear" onPress={clearLogs} color="#FF6B6B" />
        </View>
        <View style={styles.logsList}>
          {demonstrationLogs.map((log, index) => (
            <Text key={index} style={[styles.logLine, log.startsWith('  ') && styles.logIndent]}>
              {log}
            </Text>
          ))}
        </View>
      </View>

      {/* Loop Explanation */}
      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>📚 Loop Types Explanation</Text>
        
        <Text style={styles.loopTypeTitle}>🔄 FOR LOOP</Text>
        <Text style={styles.loopTypeDesc}>
          Best for: Known number of iterations
          {'\n'}Syntax: for (let i = 0; i &lt; count; i++)
        </Text>

        <Text style={styles.loopTypeTitle}>🔁 WHILE LOOP</Text>
        <Text style={styles.loopTypeDesc}>
          Best for: Condition-based iterations
          {'\n'}Syntax: while (condition) {'{...}'}
        </Text>

        <Text style={styles.loopTypeTitle}>📍 MAP()</Text>
        <Text style={styles.loopTypeDesc}>
          Best for: Transform each item
          {'\n'}Returns: New array with transformed items
        </Text>

        <Text style={styles.loopTypeTitle}>🔍 FILTER()</Text>
        <Text style={styles.loopTypeDesc}>
          Best for: Find matching items
          {'\n'}Returns: New array with matching items only
        </Text>

        <Text style={styles.loopTypeTitle}>➕ REDUCE()</Text>
        <Text style={styles.loopTypeDesc}>
          Best for: Accumulate values
          {'\n'}Returns: Single value (sum, product, etc.)
        </Text>

        <Text style={styles.loopTypeTitle}>🔎 FIND()</Text>
        <Text style={styles.loopTypeDesc}>
          Best for: Get first matching item
          {'\n'}Returns: First item that matches condition
        </Text>
      </View>

      {/* Performance Tip */}
      <View style={styles.tipCard}>
        <Text style={styles.tipTitle}>⚡ Performance Tips</Text>
        <Text style={styles.tipText}>
          • Use map() for transforming arrays{'\n'}
          • Use filter() for finding items{'\n'}
          • Use reduce() for calculations{'\n'}
          • Avoid nested loops when possible{'\n'}
          • Use const/let, never var in loops
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 15,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#007AFF',
  },
  sliderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 15,
  },
  loopCountDisplay: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#007AFF',
    minWidth: 40,
    textAlign: 'center',
  },
  buttonGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 8,
  },
  logsCard: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 15,
    borderRadius: 8,
    maxHeight: 300,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  logsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  logsList: {
    backgroundColor: '#1e1e1e',
    padding: 10,
    borderRadius: 5,
    maxHeight: 200,
  },
  logLine: {
    fontFamily: 'monospace',
    fontSize: 12,
    color: '#4EC9B0',
    marginBottom: 4,
  },
  logIndent: {
    marginLeft: 15,
    color: '#CE9178',
  },
  infoCard: {
    backgroundColor: '#e3f2fd',
    padding: 15,
    marginBottom: 15,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 10,
  },
  loopTypeTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1565C0',
    marginTop: 10,
    marginBottom: 4,
  },
  loopTypeDesc: {
    fontSize: 12,
    color: '#333',
    lineHeight: 18,
  },
  tipCard: {
    backgroundColor: '#FFF3E0',
    padding: 15,
    marginBottom: 20,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#FFA500',
  },
  tipTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFA500',
    marginBottom: 8,
  },
  tipText: {
    fontSize: 12,
    color: '#333',
    lineHeight: 18,
  },
});

export default LoopsDemo;