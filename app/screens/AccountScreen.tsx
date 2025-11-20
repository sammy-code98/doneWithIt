import React from 'react'
import { FlatList, StyleSheet, View } from 'react-native'
import AccountList from '../components/AccountList'
import Icon from '../components/Icon'
import ListItem from '../components/ListItem'
import Screen from '../components/Screen'
import colors from '../config/colors'

const menuItems = [
  {
    title: "My Listings",
    icon: {
      name: "format-list-bulleted",
      backgroundColor: colors.primary,
    },
  },
  {
    title: "My Messages",
    icon: {
      name: "email",
      backgroundColor: colors.secondary,
    },
  },
]

export default function AccountScreen() {
  return (
    <Screen style={styles.screen}>
      <View style={styles.container}>
        <AccountList title='Samuel Uzor' subTitle='samueluzor@gmail.com' image={require("../../assets/images/logo-red.png")} />
      </View>

      <View style={styles.container}>
        <FlatList data={menuItems}
          keyExtractor={menuItem => menuItem.title}
          renderItem={({ item }) => (
            <ListItem title={item.title} ImageComponent={<Icon name={item.icon.name as any} backgroundColor={item.icon.backgroundColor} />} />
          )}
        />
      </View>
    </Screen>
  )
}


const styles = StyleSheet.create({
  screen: {
    backgroundColor: colors.light
  },
  container: {
    marginVertical: 10
  }
})