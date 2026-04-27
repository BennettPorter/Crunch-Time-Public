import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import React, { useState } from "react";
import { Alert, Image, StyleSheet, View } from "react-native";
import { Button, TextInput } from "react-native-paper";
import { Auth } from "../Firebaseconfig";

type SignUpScreenProps = {
  onSwitchToLogin?: () => void;
};

export default function SignUpScreen({ onSwitchToLogin }: SignUpScreenProps) {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [displayName, setDisplayName] = useState<string>("");

  const signUp = async () => {
    try {
      await createUserWithEmailAndPassword(Auth, email, password);

      const user = Auth.currentUser;
      if (user && displayName.trim() !== "") {
        await updateProfile(user, { displayName: displayName.trim() });
      }

      createAlert("Account created!");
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
      <TextInput placeholder="Display Name" onChangeText={setDisplayName} />
      <Button mode="contained" onPress={signUp}>
        Sign Up
      </Button>
      <Button mode="text" onPress={() => onSwitchToLogin?.()}>
        Already have an account? Login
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
