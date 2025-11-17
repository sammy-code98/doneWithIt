import React from 'react'
import { Image, ImageBackground, StyleSheet, Text, View } from 'react-native'
import AppButton from '../components/AppButton'

export default function WelcomeScreen() {
  return (
    <ImageBackground style={styles.background}
      blurRadius={10}
      source={require("../../assets/images/background.jpg")}>
      <View style={styles.logoContainer}>
        <Image style={styles.logo} source={require("../../assets/images/logo-red.png")} />
        <Text style={styles.tagline}>Sell What You Don&apos;t Need</Text>
      </View>
      <View style={styles.buttonsContainer}>
        <AppButton title='Login' onPress={() => console.log("loggin")} />
        <AppButton title='Create Account' color='secondary' onPress={() => console.log("create account")} />
      </View>
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center"
  },
  logo: {
    width: 100,
    height: 100,
  },
  logoContainer: {
    position: "absolute",
    top: 70,
    alignItems: "center"
  },
  tagline: {
    fontSize: 25,
    fontWeight: "600",
    paddingVertical: 20,
  },
  buttonsContainer: {
    padding: 20,
    width: "100%"
  }
})