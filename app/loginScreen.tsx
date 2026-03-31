import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, updateProfile } from "firebase/auth";
import React, { useState } from "react";
import { Alert, StyleSheet, View } from "react-native";
import { Button, TextInput } from "react-native-paper";
import { Auth } from "../Firebaseconfig";



export default function LoginScreen() {


  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [displayName, setDisplayName] = useState<string>("");
  const auth = getAuth();

  const login = async () => {

    console.log('button pressed');
    try {
        console.log(' trying to sign in');
      await signInWithEmailAndPassword(Auth, email, password);
      createAlert('Signed in!');
    } catch (error: any) {
      
      if (error.code === "auth/user-not-found" || error.code === "auth/invalid-credential") {
        try {
            console.log('trying new account creations');
             await createUserWithEmailAndPassword(Auth, email, password);
             createAlert("Created an Account with these Credentials");
        }
        catch (createError: any) {
            console.log('error in create user account');
            
        }
        
    } else {
        createAlert(error.message);
      }
    }

    const user = Auth.currentUser;
    if (user && displayName.trim() !== '') {
    try {
      await updateProfile(user, { displayName });
      console.log('Profile updated with display name:', displayName);
    } catch (profileError) {
      console.log('Error updating profile:', profileError);
    }
  }


  };



  

const createAlert = (alert_msg: string) => {
    Alert.alert(alert_msg,'',
        [
            {
                text: 'OK',
                onPress: () => {console.log('blerp hello from creatAlert')},
            }
        ]
    )
}


  return (
    <View style={styles.container}>
      <TextInput placeholder="Email" onChangeText={setEmail} />
      <TextInput placeholder="Password" onChangeText={setPassword} secureTextEntry />
      <TextInput placeholder="Display Name" onChangeText={setDisplayName}/>
      <Button mode="contained" onPress={login}>Login/Sing Up</Button>
    </View>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
    gap: 12,
  },
});