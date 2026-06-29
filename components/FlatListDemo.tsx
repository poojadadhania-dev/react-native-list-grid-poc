import React, { useState } from 'react';
import { View, Text, StyleSheet, Button, FlatList, TextInput } from 'react-native';

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
}

const FlatListDemo = () => {
  const [users, setUsers] = useState<User[]>([
    { id: '1', name: 'Alice Johnson', email: 'alice@example.com', avatar: '👩‍🦰' },
    { id: '2', name: 'Bob Smith', email: 'bob@example.com', avatar: '👨‍💼' },
    { id: '3', name: 'Carol White', email: 'carol@example.com', avatar: '👩‍🔬' },
    { id: '4', name: 'David Lee', email: 'david@example.com', avatar: '👨‍🎨' },
    { id: '5', name: 'Emma Davis', email: 'emma@example.com', avatar: '👩‍⚕️' },
  ]);

  const [inputValue, setInputValue] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const addUser = () => {
    if (inputValue.trim()) {
      const newUser: User = {
        id: Date.now().toString(),
        name: inputValue,
        email: `${inputValue.toLowerCase()}@example.com`,
        avatar: ['👩‍🦰', '👨‍💼', '👩‍🔬', '👨‍🎨', '👩‍⚕️'][Math.floor(Math.random() * 5)],
      };
      setUsers([newUser, ...users]);
      setInputValue('');
    }
  };

  const removeUser = (id: string) => {
    setUsers(users.filter(user => user.id !== id));
  };

  const filteredUsers = users.filter(user => user.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const renderItem = ({ item }: { item: User }) => (
    <View style={styles.userCard}>
      <Text style={styles.avatar}>{item.avatar}</Text>
      <View style={styles.userInfo}>
        <Text style={styles.userName}>{item.name}</Text>
        <Text style={styles.userEmail}>{item.email}</Text>
      </View>
      <Button title="✕" onPress={() => removeUser(item.id)} color="#FF6B6B" />
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.sectionTitle}>📋 FlatList Demo</Text>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Add New User</Text>
          <TextInput style={styles.input} placeholder="Enter user name" value={inputValue} onChangeText={setInputValue} placeholderTextColor="#999" />
          <Button title="➕ Add User" onPress={addUser} />
        </View>
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Search Users</Text>
          <TextInput style={styles.input} placeholder="Search by name" value={searchTerm} onChangeText={setSearchTerm} placeholderTextColor="#999" />
          <Text style={styles.resultText}>Found: {filteredUsers.length} user(s)</Text>
        </View>
      </View>

      <FlatList
        data={filteredUsers}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        ListHeaderComponent={<Text style={styles.cardTitle}>Users List ({filteredUsers.length})</Text>}
        ListEmptyComponent={<Text style={styles.emptyText}>No users found</Text>}
        contentContainerStyle={styles.listContent}
      />

      <View style={styles.infoCard}>
        <Text style={styles.infoText}><Text style={styles.bold}>FlatList Benefits:</Text>{'\n'}• Optimized for large lists{'\n'}• Only renders visible items{'\n'}• Smooth scrolling</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  headerContainer: { paddingHorizontal: 10, paddingTop: 10 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 15, color: '#333' },
  card: { backgroundColor: '#fff', padding: 15, marginBottom: 15, borderRadius: 8, elevation: 3 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 10, color: '#4ECDC4' },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 10, marginBottom: 10, borderRadius: 5, fontSize: 14, color: '#333' },
  resultText: { fontSize: 14, color: '#666', marginTop: 10 },
  listContent: { paddingHorizontal: 10, paddingBottom: 20 },
  userCard: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, paddingHorizontal: 10, marginBottom: 10, backgroundColor: '#f9f9f9', borderRadius: 8, borderLeftWidth: 4, borderLeftColor: '#4ECDC4' },
  avatar: { fontSize: 32, marginRight: 15 },
  userInfo: { flex: 1 },
  userName: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  userEmail: { fontSize: 12, color: '#999', marginTop: 4 },
  emptyText: { textAlign: 'center', color: '#999', padding: 20 },
  infoCard: { backgroundColor: '#e8f5e9', padding: 15, marginHorizontal: 10, marginBottom: 15, borderRadius: 8, borderLeftWidth: 4, borderLeftColor: '#4CAF50' },
  infoText: { fontSize: 13, color: '#333', lineHeight: 20 },
  bold: { fontWeight: 'bold', color: '#4CAF50' },
});

export default FlatListDemo;