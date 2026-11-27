import { View, Text } from 'react-native'
import React from 'react'

// third party libraries
import { responsiveFontSize } from 'react-native-responsive-dimensions'

interface ILoadingPercent {
  loadingPercent: number
  fontSize: any
}
export const LoadingPercent = ({ loadingPercent, fontSize }: ILoadingPercent) => {
  return (
    <View>
      <Text style={{ fontSize: responsiveFontSize(fontSize) }}>{Math.floor(loadingPercent * 100)} %</Text>
    </View>
  )
}
