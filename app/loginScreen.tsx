import { signInWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import { Alert, Image, StyleSheet, View } from "react-native";
import { Button, TextInput } from "react-native-paper";
import { Auth } from "../Firebaseconfig";

type LoginScreenProps = {
  onSwitchToSignUp?: () => void;
};

export default function LoginScreen({ onSwitchToSignUp }: LoginScreenProps) {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const login = async () => {
    try {
      await signInWithEmailAndPassword(Auth, email, password);
      createAlert("Signed in!");
    } catch (error: any) {
      createAlert(error.message);
    }
  };

  const createAlert = (alert_msg: string) => {
    Alert.alert(alert_msg, "", [
      {
        text: "OK",
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Image source={require("../assets/images/crunchtime-logo.png")} style={styles.logo} />
      <TextInput placeholder="Email" onChangeText={setEmail} autoCapitalize="none" />
      <TextInput placeholder="Password" onChangeText={setPassword} secureTextEntry />
      <Button mode="contained" onPress={login}>
        Login
      </Button>
      <Button mode="text" onPress={onSwitchToSignUp ?? (() => {})} disabled={!onSwitchToSignUp}>
        Need an account? Sign Up
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 20,
    gap: 12,
  },
  logo: {
    width: 280,
    height: 180,
    resizeMode: "contain",
    alignSelf: "center",
    marginBottom: 8,
  },
});