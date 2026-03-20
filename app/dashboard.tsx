import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const router = useRouter();
  const { email } = useLocalSearchParams();

  const [isLoggedIn, setIsLoggedIn] = useState(true);

  useEffect(() => {
    if (!isLoggedIn) {
      router.replace("/login");
    }
  }, [isLoggedIn]);

  const handleLogout = () => {
    setIsLoggedIn(false);
    router.replace("/login");
  };

  return (
    <View style={styles.container}>
        <Image source={{ uri: "https://media.livewallpapers.com/images/high/cute-pink-cat-wallpaper-25.webp"}} style={styles.image}/>
      <Text style={styles.title}>Welcome!</Text>

      <Text style={styles.text}>{email}</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          router.push({
            pathname: "/profile",
            params: { email: email }
          })
        }
      >
        <Text style={styles.buttonText}>Go to Profile</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.logout} onPress={handleLogout}>
        <Text style={styles.buttonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: "center", 
    padding: 20, 
    backgroundColor: "#fed4de" 
    },
  image: { 
    width: 200, 
    height: 200, 
    marginHorizontal: 65 
    },
  title: {
    fontSize: 40,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 15,
    color: '#ff69b4',
    },

  text: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 25,
    color: "#ff69b4",
    },

  email: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 15,
    color: "#555",
    },

  button: {
    backgroundColor: "#ff8fb1",
    padding: 14,
    borderRadius: 12,
    marginTop: 10,
    },

  logout: {
    backgroundColor: "#ff5c8a",
    padding: 14,
    borderRadius: 12,
    marginTop: 10,
    },

  buttonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
    },
});