import React from 'react';
import { Image, StyleSheet, TouchableHighlight, View } from 'react-native';
import colors from '../config/colors';
import AppText from './AppText';

interface ListItemProps {
  image: string | any;
  title: string;
  subTitle: string,
  onPress: () => void
}

export default function ListItem({ image, title, subTitle, onPress }: ListItemProps) {
  return (
    <TouchableHighlight underlayColor={colors.light} onPress={onPress}>
    <View style={styles.container}>
      <Image style={styles.image} source={image} />

      <View>
        <AppText style={styles.title}>{title}</AppText>
        <AppText>{subTitle}</AppText>
      </View>
    </View>
    </TouchableHighlight>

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