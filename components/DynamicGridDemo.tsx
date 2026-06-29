import React, { useState } from 'react';
import { View, Text, StyleSheet, Button, TextInput, FlatList } from 'react-native';

interface Product {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

const DynamicListDemo = () => {
  const [products, setProducts] = useState<Product[]>([
    { id: '1', name: 'Laptop', price: 999, quantity: 5 },
    { id: '2', name: 'Mouse', price: 25, quantity: 50 },
    { id: '3', name: 'Keyboard', price: 75, quantity: 30 },
    { id: '4', name: 'Monitor', price: 299, quantity: 10 },
  ]);

  const [productName, setProductName] = useState('');
  const [productPrice, setProductPrice] = useState('');

  const addProduct = () => {
    if (productName.trim() && productPrice.trim()) {
      const newProduct: Product = {
        id: Date.now().toString(),
        name: productName,
        price: parseFloat(productPrice),
        quantity: 1,
      };
      setProducts([...products, newProduct]);
      setProductName('');
      setProductPrice('');
    }
  };

  const removeProduct = (id: string) => {
    setProducts(products.filter(product => product.id !== id));
  };

  const updateQuantity = (id: string, newQuantity: number) => {
    setProducts(products.map(product => product.id === id ? { ...product, quantity: newQuantity } : product));
  };

  const totalPrice = products.reduce((sum, product) => sum + product.price * product.quantity, 0);
  const totalItems = products.reduce((sum, product) => sum + product.quantity, 0);

  const renderHeader = () => (
    <View>
      <Text style={styles.sectionTitle}>🛒 Dynamic List Demo</Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Add Product</Text>
        <TextInput 
          style={styles.input} 
          placeholder="Product name" 
          value={productName} 
          onChangeText={setProductName} 
          placeholderTextColor="#999" 
        />
        <TextInput 
          style={styles.input} 
          placeholder="Price" 
          value={productPrice} 
          onChangeText={setProductPrice} 
          keyboardType="decimal-pad" 
          placeholderTextColor="#999" 
        />
        <Button title="➕ Add Product" onPress={addProduct} />
      </View>

      <View style={styles.summaryCard}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Total Products:</Text>
          <Text style={styles.summaryValue}>{products.length}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Total Items:</Text>
          <Text style={styles.summaryValue}>{totalItems}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Total Price:</Text>
          <Text style={styles.summaryValue}>${totalPrice.toFixed(2)}</Text>
        </View>
      </View>

      <Text style={styles.cardTitle}>Products ({products.length})</Text>
    </View>
  );

  const renderProduct = ({ item }: { item: Product }) => (
    <View style={styles.productCard}>
      <View style={styles.productHeader}>
        <Text style={styles.productName}>{item.name}</Text>
        <Text style={styles.productPrice}>${item.price.toFixed(2)}</Text>
      </View>
      <View style={styles.productFooter}>
        <View style={styles.quantityControl}>
          <Button 
            title="−" 
            onPress={() => updateQuantity(item.id, Math.max(0, item.quantity - 1))} 
            color="#FFA07A" 
          />
          <Text style={styles.quantityText}>{item.quantity}</Text>
          <Button 
            title="+" 
            onPress={() => updateQuantity(item.id, item.quantity + 1)} 
            color="#4ECDC4" 
          />
        </View>
        <Text style={styles.subtotal}>Subtotal: ${(item.price * item.quantity).toFixed(2)}</Text>
        <Button title="🗑️" onPress={() => removeProduct(item.id)} color="#FF6B6B" />
      </View>
    </View>
  );

  const renderFooter = () => (
    <View style={styles.infoCard}>
      <Text style={styles.infoText}>
        <Text style={styles.bold}>Dynamic List:</Text>
        {'\n'}• Add products dynamically
        {'\n'}• Update quantities
        {'\n'}• Calculate totals
        {'\n'}• Remove items
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        renderItem={renderProduct}
        keyExtractor={item => item.id}
        ListHeaderComponent={renderHeader}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={<Text style={styles.emptyText}>No products - Add one!</Text>}
        contentContainerStyle={styles.listContent}
        scrollEnabled={true}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 15, color: '#333', paddingHorizontal: 10, paddingTop: 10 },
  card: { backgroundColor: '#fff', padding: 15, marginBottom: 15, marginHorizontal: 10, borderRadius: 8, elevation: 3 },
  cardTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 10, color: '#45B7D1', paddingHorizontal: 10 },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 10, marginBottom: 10, borderRadius: 5, fontSize: 14, color: '#333' },
  summaryCard: { backgroundColor: '#FFF3E0', padding: 15, marginBottom: 15, marginHorizontal: 10, borderRadius: 8, borderLeftWidth: 4, borderLeftColor: '#FFA500' },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10, paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: '#FFE0B2' },
  summaryLabel: { fontSize: 14, color: '#333', fontWeight: '600' },
  summaryValue: { fontSize: 14, color: '#FFA500', fontWeight: 'bold' },
  productCard: { backgroundColor: '#f9f9f9', padding: 12, marginBottom: 12, marginHorizontal: 10, borderRadius: 6, borderLeftWidth: 4, borderLeftColor: '#45B7D1' },
  productHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  productName: { fontSize: 15, fontWeight: 'bold', color: '#333' },
  productPrice: { fontSize: 15, fontWeight: 'bold', color: '#45B7D1' },
  productFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  quantityControl: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  quantityText: { fontSize: 14, fontWeight: 'bold', minWidth: 30, textAlign: 'center', color: '#333' },
  subtotal: { fontSize: 12, color: '#666' },
  listContent: { paddingBottom: 20 },
  emptyText: { textAlign: 'center', color: '#999', padding: 30, fontSize: 16 },
  infoCard: { backgroundColor: '#f3e5f5', padding: 15, marginBottom: 15, marginHorizontal: 10, borderRadius: 8, borderLeftWidth: 4, borderLeftColor: '#9C27B0' },
  infoText: { fontSize: 13, color: '#333', lineHeight: 20 },
  bold: { fontWeight: 'bold', color: '#9C27B0' },
});

export default DynamicListDemo;