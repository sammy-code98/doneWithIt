import React from 'react';
import { Image, StyleSheet, TouchableHighlight, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import colors from '../config/colors';
import AppText from './AppText';

interface ListItemProps {
  image: string | any;
  title: string;
  subTitle: string,
  onPress: () => void
  renderRightActions?: (progress: any, dragX: any) => React.ReactNode;
}

export default function ListItem({ image, title, subTitle, onPress, renderRightActions }: ListItemProps) {
  return (
    <GestureHandlerRootView>
      <Swipeable renderRightActions={renderRightActions}>
    <TouchableHighlight underlayColor={colors.light} onPress={onPress}>
    <View style={styles.container}>
      <Image style={styles.image} source={image} />

      <View>
        <AppText style={styles.title}>{title}</AppText>
        <AppText>{subTitle}</AppText>
      </View>
    </View>
    </TouchableHighlight>
      </Swipeable>
    </GestureHandlerRootView>

  )
}


const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15
  },
  image: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 10
  },
  title: {
    fontWeight: "bold",
  },
  subTitle: {
    color: colors.medium
  }
})