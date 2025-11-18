import React from 'react'
import { FlatList } from 'react-native'
import ListItem from '../components/ListItem'
import ListItemDeleteAction from '../components/ListItemDeleteAction'
import ListItemSeperator from '../components/ListItemSeperator'
import Screen from "../components/Screen"


const messages = [
  {
    id: 1,
    title: "T1",
    description: "D1",
    image: require("../../assets/images/logo-red.png")
  },
  {
    id: 2,
    title: "T2",
    description: "D2",
    image: require("../../assets/images/logo-red.png")
  }
  , {
    id: 3,
    title: "T3",
    description: "D3",
    image: require("../../assets/images/logo-red.png")
  }
]
export default function MessagesScreen() {
  return (
    <Screen>
      <FlatList data={messages}
        keyExtractor={msg => msg.id.toString()}
        renderItem={({ item }) => <ListItem 
         image={item.image}
          title={item.title} 
          subTitle={item.description}
          onPress={() => console.log(item)}
          renderRightActions={ListItemDeleteAction}

          />}
        ItemSeparatorComponent={ListItemSeperator}
      />
    </Screen>
  )
}
