import { ReactNode } from 'react'
import { Platform, StyleSheet, Text } from 'react-native'

interface AppTextProps {
  children:ReactNode
}
export default function AppText({children}:AppTextProps) {
  return (
    <Text style={styles.text}>{children}</Text>
  )
}


const styles = StyleSheet.create({
  text:{
    fontSize:18,
    fontFamily: Platform.OS === "android"  ? "Roboto" : "Avenir"
  }
})