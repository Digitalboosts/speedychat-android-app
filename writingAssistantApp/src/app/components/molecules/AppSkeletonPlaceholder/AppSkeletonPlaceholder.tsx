import React from 'react';
import { ScrollView, View } from "react-native";
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';
import { useSelector } from 'react-redux';

export const AppSkeletonPlaceholder = () => {
  const { darkMode } = useSelector((store: any) => store.AppReducer);

  const backgroundColor = darkMode ? '#121212' : '#ffffff'; // Adjust colors for dark/light mode
  const skeletonBackgroundColor = darkMode ? '#2c2c2c' : '#e0e0e0';
  const skeletonHighlightColor = darkMode ? '#444444' : '#f5f5f5';

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor }}
      contentContainerStyle={{ alignItems: 'center' }}
    >
      <SkeletonPlaceholder
        backgroundColor={skeletonBackgroundColor}
        highlightColor={skeletonHighlightColor}
      >
        <View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }} />
          <View style={{ marginTop: 10, marginBottom: 15 }}>
            <View style={{ width: 300, height: 10, borderRadius: 4 }} />
            <View style={{ marginTop: 6, width: 250, height: 10, borderRadius: 4 }} />
            <View style={{ marginTop: 6, width: 350, height: 100, borderRadius: 4 }} />
          </View>
        </View>
      </SkeletonPlaceholder>

      <SkeletonPlaceholder
        backgroundColor={skeletonBackgroundColor}
        highlightColor={skeletonHighlightColor}
      >
        <View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }} />
          <View style={{ marginTop: 10, marginBottom: 15 }}>
            <View style={{ width: 300, height: 10, borderRadius: 4 }} />
            <View style={{ marginTop: 6, width: 250, height: 10, borderRadius: 4 }} />
            <View style={{ marginTop: 6, width: 350, height: 200, borderRadius: 4 }} />
          </View>
        </View>
      </SkeletonPlaceholder>

      <SkeletonPlaceholder
        backgroundColor={skeletonBackgroundColor}
        highlightColor={skeletonHighlightColor}
      >
        <View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }} />
          <View style={{ marginTop: 10, marginBottom: 15 }}>
            <View style={{ width: 300, height: 10, borderRadius: 4 }} />
            <View style={{ marginTop: 6, width: 250, height: 10, borderRadius: 4 }} />
            <View style={{ display: 'flex', flexDirection: 'row', gap: 10 }}>
              <View style={{ marginTop: 6, width: 150, height: 200, borderRadius: 4 }} />
              <View style={{ marginTop: 6, width: 150, height: 200, borderRadius: 4 }} />
            </View>
          </View>
        </View>
      </SkeletonPlaceholder>
    </ScrollView>
  );
};
