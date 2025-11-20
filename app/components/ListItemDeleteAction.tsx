import { MaterialCommunityIcons } from '@expo/vector-icons'
import React from 'react'
import { StyleSheet, TouchableWithoutFeedback, View } from 'react-native'
import colors from '../config/colors'

interface ListItemDeleteActionProp {
  onPress: () => void
}
export default function ListItemDeleteAction({onPress}:ListItemDeleteActionProp) {
  return (
    <TouchableWithoutFeedback onPress={onPress}>
      <View style={styles.container}>
        <MaterialCommunityIcons name='trash-can' size={35} color={colors.white} />
      </View>
    </TouchableWithoutFeedback>
  )
}


const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.danger,
    width: 70,
    justifyContent: "center",
    alignItems: "center",
    borderBottomLeftRadius: 12,
    borderTopLeftRadius: 12
  }
})