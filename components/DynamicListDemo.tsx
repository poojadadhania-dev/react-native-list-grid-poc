import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Button,
  TextInput,
} from 'react-native';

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
    setProducts(
      products.map(product =>
        product.id === id ? { ...product, quantity: newQuantity } : product
      )
    );
  };

  const totalPrice = products.reduce((sum, product) => sum + product.price * product.quantity, 0);
  const totalItems = products.reduce((sum, product) => sum + product.quantity, 0);

  return (
    <ScrollView style={styles.container}>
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

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Products ({products.length})</Text>
        
        {products.length === 0 ? (
          <Text style={styles.emptyText}>No products added</Text>
        ) : (
          products.map((product) => (
            <View key={product.id} style={styles.productCard}>
              <View style={styles.productHeader}>
                <Text style={styles.productName}>{product.name}</Text>
                <Text style={styles.productPrice}>${product.price.toFixed(2)}</Text>
              </View>
              
              <View style={styles.productFooter}>
                <View style={styles.quantityControl}>
                  <Button
                    title="−"
                    onPress={() => updateQuantity(product.id, Math.max(0, product.quantity - 1))}
                    color="#FFA07A"
                  />
                  <Text style={styles.quantityText}>{product.quantity}</Text>
                  <Button
                    title="+"
                    onPress={() => updateQuantity(product.id, product.quantity + 1)}
                    color="#4ECDC4"
                  />
                </View>
                
                <Text style={styles.subtotal}>
                  Subtotal: ${(product.price * product.quantity).toFixed(2)}
                </Text>
                
                <Button
                  title="🗑️"
                  onPress={() => removeProduct(product.id)}
                  color="#FF6B6B"
                />
              </View>
            </View>
          ))
        )}
      </View>

      <View style={styles.codeCard}>
        <Text style={styles.codeTitle}>📝 Code Example (map loop):</Text>
        <View style={styles.codeBlock}>
          <Text style={styles.code}>
            {`products.map((product) => (\n  <View key={product.id}>\n    {/* Render each product */}\n  </View>\n))`}
          </Text>
        </View>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoText}>
          <Text style={styles.bold}>Dynamic List Features:</Text>
          {'\n'}• Add products dynamically
          {'\n'}• Update quantities in real-time
          {'\n'}• Calculate totals automatically
          {'\n'}• Remove items from list
          {'\n'}• Using map() to loop through items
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
    color: '#45B7D1',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
    fontSize: 14,
    color: '#333',
  },
  summaryCard: {
    backgroundColor: '#FFF3E0',
    padding: 15,
    marginBottom: 15,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#FFA500',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#FFE0B2',
  },
  summaryLabel: {
    fontSize: 14,
    color: '#333',
    fontWeight: '600',
  },
  summaryValue: {
    fontSize: 14,
    color: '#FFA500',
    fontWeight: 'bold',
  },
  productCard: {
    backgroundColor: '#f9f9f9',
    padding: 12,
    marginBottom: 12,
    borderRadius: 6,
    borderLeftWidth: 4,
    borderLeftColor: '#45B7D1',
  },
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  productName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333',
  },
  productPrice: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#45B7D1',
  },
  productFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  quantityText: {
    fontSize: 14,
    fontWeight: 'bold',
    minWidth: 30,
    textAlign: 'center',
    color: '#333',
  },
  subtotal: {
    fontSize: 12,
    color: '#666',
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    padding: 20,
  },
  codeCard: {
    backgroundColor: '#263238',
    padding: 15,
    marginBottom: 15,
    borderRadius: 8,
  },
  codeTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  codeBlock: {
    backgroundColor: '#1e1e1e',
    padding: 10,
    borderRadius: 5,
  },
  code: {
    fontFamily: 'monospace',
    fontSize: 12,
    color: '#4EC9B0',
  },
  infoCard: {
    backgroundColor: '#f3e5f5',
    padding: 15,
    marginBottom: 15,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#9C27B0',
  },
  infoText: {
    fontSize: 13,
    color: '#333',
    lineHeight: 20,
  },
  bold: {
    fontWeight: 'bold',
    color: '#9C27B0',
  },
});

export default DynamicListDemo;