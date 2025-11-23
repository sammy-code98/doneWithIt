import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import colors from '../config/colors';
import AppText from './AppText';

interface CardProps {
  title: string;
  subText: string;
  image: string | any
}
export default function Card({ title, subText, image }: CardProps) {
  return (
    <View style={styles.card}>
      <Image style={styles.image} source={image} />
      <View style={styles.detailsContainer}>
        <AppText style={styles.title}>{title}</AppText>
        <AppText style={styles.subTitle}>{subText}</AppText>
      </View>
    </View>
  )
}


const styles = StyleSheet.create({
  card: {
    borderRadius: 15,
    backgroundColor: colors.white,
    marginBottom: 20,
    overflow:"hidden"
  },
  image: {
    width: "100%",
    height: 200
  },
  detailsContainer: {
    padding: 20,
  },
  title: {
    marginBottom: 7
  },
  subTitle: {
    color: colors.secondary,
    fontWeight: "bold"
  }
})