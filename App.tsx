import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Button,
  SafeAreaView,
} from 'react-native';
import DynamicGridDemo from './components/DynamicGridDemo';
import FlatListDemo from './components/FlatListDemo';
import DynamicListDemo from './components/DynamicListDemo';
import LoopsDemo from './components/LoopsDemo';

export default function App() {
  const [activeTab, setActiveTab] = useState<'grid' | 'flatlist' | 'list' | 'loops'>('grid');

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>React Native Lists & Loops Demo</Text>
      
      <View style={styles.tabContainer}>
        <Button
          title="Grid"
          onPress={() => setActiveTab('grid')}
          color={activeTab === 'grid' ? '#007AFF' : '#999'}
        />
        <Button
          title="FlatList"
          onPress={() => setActiveTab('flatlist')}
          color={activeTab === 'flatlist' ? '#007AFF' : '#999'}
        />
        <Button
          title="List"
          onPress={() => setActiveTab('list')}
          color={activeTab === 'list' ? '#007AFF' : '#999'}
        />
        <Button
          title="Loops"
          onPress={() => setActiveTab('loops')}
          color={activeTab === 'loops' ? '#007AFF' : '#999'}
        />
      </View>

      <View style={styles.contentContainer}>
        {activeTab === 'grid' && (
          <ScrollView>
            <DynamicGridDemo />
          </ScrollView>
        )}
        {activeTab === 'flatlist' && <FlatListDemo />}
        {activeTab === 'list' && (
          <ScrollView>
            <DynamicListDemo />
          </ScrollView>
        )}
        {activeTab === 'loops' && (
          <ScrollView>
            <LoopsDemo />
          </ScrollView>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    marginTop: 10,
    color: '#333',
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 15,
    paddingHorizontal: 5,
    gap: 5,
  },
  contentContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
});