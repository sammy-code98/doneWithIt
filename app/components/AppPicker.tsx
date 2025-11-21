import { MaterialCommunityIcons } from '@expo/vector-icons'
import React, { useState } from 'react'
import { Button, FlatList, Modal, StyleSheet, TouchableWithoutFeedback, View } from 'react-native'
import colors from '../config/colors'
import AppText from './AppText'
import PickerItem from './PickerItem'
import Screen from './Screen'

interface AppPickertProps {
  icon?: any;
  placeholder:string;
  items:any;
  selectedItem:any;
  onSelectedItem:any;
}
export default function AppPicker({ icon,placeholder,onSelectedItem, selectedItem, items }: AppPickertProps) {
  const [modalVisible, setModalVisible] = useState<boolean>(false)
  return (
    <>
    <TouchableWithoutFeedback onPress={() => setModalVisible(true)}>

    <View style={styles.container}>
      {icon &&
        <MaterialCommunityIcons name={icon} size={20} color={colors.medium} style={styles.icon} />
      }
      <AppText style={styles.text}>{selectedItem ? selectedItem.label :  placeholder}</AppText>

      <MaterialCommunityIcons name="chevron-down" 
      size={20} color={colors.medium} 
       />
    </View>
    </TouchableWithoutFeedback>
    <Modal visible={modalVisible} animationType='slide'>
      <Screen>
      <Button title='Close' onPress={() => setModalVisible(false)}/>

        <FlatList data={items} keyExtractor={item => item.value.toString()}
          renderItem={({item}) => <PickerItem label={item.label} 
          onPress={() => {
            setModalVisible(true)
            onSelectedItem(item)
          }}/>}
          />
      </Screen>
    </Modal>
    </>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.light,
    borderRadius: 25,
    flexDirection: "row",
    width: "100%",
    padding: 15,
    marginVertical: 15
  },
  icon: {
    marginRight: 10
  },
  text:{
    flex:1
  }

})


// const categories = [
//   { label: "Furniture", value: 1 },
//   { label: "Clothing", value: 2 },
//   { label: "Cameras", value: 3 },
// ];
