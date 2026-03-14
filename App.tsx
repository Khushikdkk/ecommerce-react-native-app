import React, { useState } from "react";
import { View, Text, FlatList, Pressable, StyleSheet } from "react-native";
import { NavigationContainer, DefaultTheme } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

type Product = {
  id: string;
  name: string;
  price: number;
};

const MyTheme = {
  ...DefaultTheme,
  dark: false,
  colors: {
    ...DefaultTheme.colors,
    background: "#f2f2f2",
    card: "#ffffff",
    text: "#000000"
  }
};

const PRODUCTS: Product[] = [
  { id: "1", name: "iPhone 15", price: 999 },
  { id: "2", name: "Nike Shoes", price: 120 },
  { id: "3", name: "Macbook Air", price: 1200 },
  { id: "4", name: "Headphones", price: 80 },
];

const Tab = createBottomTabNavigator();

export default function App() {
  const [cart, setCart] = useState<string[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);

  function addToCart(id: string) {
    setCart((prev) => [...prev, id]);
  }

  function addToWishlist(id: string) {
    setWishlist((prev) => [...prev, id]);
  }

  function ProductsScreen() {
    return (
      <View style={styles.container}>
        <FlatList
          data={PRODUCTS}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.title}>{item.name}</Text>
              <Text style={styles.price}>${item.price}</Text>

              <View style={styles.buttons}>
                <Pressable
                  style={styles.cartButton}
                  onPress={() => addToCart(item.id)}
                >
                  <Text style={styles.buttonText}>Add to Cart</Text>
                </Pressable>

                <Pressable
                  style={styles.wishButton}
                  onPress={() => addToWishlist(item.id)}
                >
                  <Text style={styles.buttonText}>Wishlist</Text>
                </Pressable>
              </View>
            </View>
          )}
        />
      </View>
    );
  }

  function CartScreen() {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Items in Cart: {cart.length}</Text>
      </View>
    );
  }

  function WishlistScreen() {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Wishlist Items: {wishlist.length}</Text>
      </View>
    );
  }

  function ProfileScreen() {
    return (
      <View style={styles.center}>
        <Text style={styles.profileTitle}>Profile</Text>
        <Text style={styles.text}>Name: Student</Text>
        <Text style={styles.text}>Email: student@email.com</Text>
        <Text style={styles.text}>Orders: 2</Text>
      </View>
    );
  }

  return (
    <NavigationContainer theme={MyTheme}>
      <Tab.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: "#ffffff" },
          headerTitleStyle: { color: "#000" },
        }}
      >
        <Tab.Screen name="Products" component={ProductsScreen} />
        <Tab.Screen name="Cart" component={CartScreen} />
        <Tab.Screen name="Wishlist" component={WishlistScreen} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f2f2f2",
  },

  card: {
    backgroundColor: "#ffffff",
    padding: 15,
    marginVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
  },

  price: {
    fontSize: 16,
    marginTop: 5,
    color: "#333",
  },

  buttons: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },

  cartButton: {
    backgroundColor: "#1976d2",
    padding: 8,
    borderRadius: 5,
  },

  wishButton: {
    backgroundColor: "#e53935",
    padding: 8,
    borderRadius: 5,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff",
  },

  text: {
    fontSize: 16,
    color: "#000",
  },

  profileTitle: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#000",
  },
});