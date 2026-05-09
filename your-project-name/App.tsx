import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
// Ensure these paths are correct and files use .tsx
import { AuthProvider, useAuth } from './context/AuthContext'; 
import Navbar from './components/Navbar';
import Login from './pages/Login';

// 1. Define an Interface for your Product
interface Product {
  id: number;
  name: string;
  price: string;
}

const ProductList: React.FC = () => {
  const products: Product[] = [
    { id: 1, name: "Knalpot Racing Proliner", price: "Rp 1.200.000" },
    { id: 2, name: "Master Rem Radial RCB", price: "Rp 850.000" },
    { id: 3, name: "Velg Jari-Jari Gold", price: "Rp 2.500.000" },
  ];

  return (
    <View style={styles.grid}>
      {products.map(product => (
        <View key={product.id} style={styles.card}>
          <View style={styles.placeholder}>
            <Text>Part Image</Text>
          </View>
          <Text style={styles.productName}>{product.name}</Text>
          <Text style={styles.price}>{product.price}</Text>
          <TouchableOpacity style={styles.buyBtn}>
            <Text style={{ color: 'white', fontWeight: 'bold' }}>Add to Cart</Text>
          </TouchableOpacity>
        </View>
      ))}
    </View>
  );
};

const MainContent: React.FC = () => {
  // 2. The 'user' variable needs to be typed in your AuthContext.js/tsx
  const { user } = useAuth();

  return (
    <ScrollView style={styles.container}>
      {user ? (
        <View>
          <Text style={styles.title}>Available Indo Parts</Text>
          <ProductList />
        </View>
      ) : (
        <View style={styles.center}>
          <Text style={styles.title}>Exclusive Catalog</Text>
          <Text style={{ marginBottom: 20 }}>Please login to view parts.</Text>
          <Login />
        </View>
      )}
    </ScrollView>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: '#f4f4f4' }}>
        <Navbar />
        <MainContent />
      </SafeAreaView>
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
  },
  center: {
    alignItems: 'center',
    marginTop: 50,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 15,
  },
  grid: {
    flexDirection: 'column',
    // gap: 15 is only supported in RN 0.71+. 
    // If it fails, remove this and use marginBottom in 'card'
    gap: 15, 
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    alignItems: 'center',
  },
  placeholder: {
    width: '100%',
    height: 120,
    backgroundColor: '#eee',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  productName: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 10,
  },
  price: {
    color: '#e74c3c',
    fontWeight: 'bold',
    marginVertical: 5,
  },
  buyBtn: {
    backgroundColor: '#27ae60',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginTop: 5,
  },
});