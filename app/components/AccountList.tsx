import React from 'react';
import { Image, StyleSheet, TouchableHighlight, View } from 'react-native';
import colors from '../config/colors';
import AppText from './AppText';

interface AccountListProps {
  image?: string | any;
  title: string;
  subTitle?: string,
  ImageComponent?: React.ReactNode
}


export default function AccountList({ image, ImageComponent, title, subTitle }: AccountListProps) {
  return (
    <TouchableHighlight underlayColor={colors.light}>
      <View style={styles.container}>
        {ImageComponent}
        {image && <Image style={styles.image} source={image} />}
        <View style={styles.detailContainer}>
          <AppText style={styles.title}>{title}</AppText>
          {subTitle && <AppText style={styles.subTitle}>{subTitle}</AppText>}
        </View>
      </View>
    </TouchableHighlight>

  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
  },
  image: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  detailContainer: {
    marginLeft: 10,
    justifyContent: "center"
  },
  title: {
    fontWeight: "bold",
  },
  subTitle: {
    color: colors.medium
  }
})