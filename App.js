import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

export default function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState(null);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    // Placeholder: could fetch products from backend or Firebase
  }, []);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const addProduct = () => {
    if (name && price && image) {
      const newProduct = { id: Date.now().toString(), name, price, image };
      setProducts([...products, newProduct]);
      setName('');
      setPrice('');
      setImage(null);
    }
  };

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const handlePayment = async () => {
    try {
      const res = await fetch("https://mon-app-vente.onrender.com/pay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: cart.reduce((sum, p) => sum + parseFloat(p.price), 0) })
      });
      const data = await res.json();
      alert(data.message || "Paiement simulé avec succès !");
      setCart([]);
    } catch (err) {
      alert("Erreur de paiement");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🛒 Mon App Vente</Text>

      <TextInput style={styles.input} placeholder="Nom du produit" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Prix" keyboardType="numeric" value={price} onChangeText={setPrice} />
      <Button title="Choisir une image" onPress={pickImage} />
      {image && <Image source={{ uri: image }} style={styles.image} />}
      <Button title="Publier le produit" onPress={addProduct} />

      <Text style={styles.subtitle}>Produits disponibles</Text>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.imageSmall} />
            <View style={{ flex: 1 }}>
              <Text style={styles.productName}>{item.name}</Text>
              <Text style={styles.price}>{item.price} FCFA</Text>
            </View>
            <TouchableOpacity onPress={() => addToCart(item)} style={styles.btn}>
              <Text style={styles.btnText}>+ Panier</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <Button title={`Payer (${cart.length} articles)`} onPress={handlePayment} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f8f8f8" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10 },
  subtitle: { fontSize: 18, fontWeight: "bold", marginTop: 20 },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 8, marginVertical: 5, borderRadius: 8 },
  image: { width: "100%", height: 200, marginVertical: 10, borderRadius: 10 },
  imageSmall: { width: 80, height: 80, borderRadius: 10, marginRight: 10 },
  card: { flexDirection: "row", alignItems: "center", backgroundColor: "#fff", padding: 10, borderRadius: 10, marginVertical: 5 },
  productName: { fontSize: 16, fontWeight: "bold" },
  price: { color: "green", marginTop: 5 },
  btn: { backgroundColor: "#007bff", padding: 10, borderRadius: 8 },
  btnText: { color: "#fff" }
});
