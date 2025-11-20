import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from "react-native-gesture-handler";
import Icon from '../components/Icon';
import ListItem from '../components/ListItem';
import ListItemSeperator from '../components/ListItemSeperator';
import Screen from '../components/Screen';
import colors from '../config/colors';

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
    <GestureHandlerRootView style={{ flex: 1 }}>
    <Screen style={styles.screen}>
      <View style={styles.container}>
          <ListItem title='Samuel Uzor' subTitle='samueluzor@gmail.com' image={require("../../assets/images/logo-red.png")} />
      </View>

      <View style={styles.container}>
        <FlatList data={menuItems}
          keyExtractor={menuItem => menuItem.title}
          renderItem={({ item }) => (
            <ListItem title={item.title} ImageComponent={<Icon name={item.icon.name} backgroundColor={item.icon.backgroundColor} />} />
          )}
            ItemSeparatorComponent={ListItemSeperator}
        />
      </View>
        <ListItem title="Log Out" ImageComponent={<Icon name={"logout"} backgroundColor={colors.logout} />} />
    </Screen>
    </GestureHandlerRootView>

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