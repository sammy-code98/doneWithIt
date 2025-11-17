import { ReactNode } from 'react'
import { Platform, StyleSheet, Text } from 'react-native'

interface AppTextProps {
  children: ReactNode,
  style?: any
}
export default function AppText({ children, style }: AppTextProps) {
  return (
    <Text style={[styles.text, style]}>{children}</Text>
  )
}


const styles = StyleSheet.create({
  text:{
    fontSize:18,
    fontFamily: Platform.OS === "android"  ? "Roboto" : "Avenir"
  }
})