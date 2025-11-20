import React, { useState } from 'react';
import { FlatList } from 'react-native';
import { GestureHandlerRootView } from "react-native-gesture-handler";
import ListItem from '../components/ListItem';
import ListItemDeleteAction from '../components/ListItemDeleteAction';
import ListItemSeperator from '../components/ListItemSeperator';
import Screen from "../components/Screen";

interface initialMessagesI {
  id: number,
  title: string;
  description: string;
  image: string
}
const initialMessages: initialMessagesI[] = [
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
  const [messages, setMessages] = useState<initialMessagesI[]>(initialMessages)
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [refreshing, setRefreshing] = useState<boolean>(false)

  const handleDelete = (message: initialMessagesI) => {
    const newMessages = messages.filter(m => m.id !== message.id)
    setMessages(newMessages)
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>

    <Screen>
      <FlatList data={messages}
        keyExtractor={msg => msg.id.toString()}
        renderItem={({ item }) => <ListItem 
         image={item.image}
          title={item.title} 
          subTitle={item.description}
          onPress={() => console.log(item)}
          renderRightActions={() => <ListItemDeleteAction onPress={() => handleDelete(item)} />}

          />}
        ItemSeparatorComponent={ListItemSeperator}
        refreshing={refreshing}
        onRefresh={() => {
          setMessages([
            {
              id: 3,
              title: "T3",
              description: "D3",
              image: require("../../assets/images/logo-red.png")
            }
          ])
        }}
      />
    </Screen>
    </GestureHandlerRootView>

  )
}
