import React from 'react';
import { ActivityIndicator, Text, View } from "react-native";
import { useSelector } from 'react-redux';

export const NewLoader = () => {
  const { isAuth } = useSelector((store: any) => store.AuthReducer);
  return (
    <View style={{ flex: 1, height: "100%", backgroundColor: '#42ccb4', justifyContent: 'center', paddingHorizontal: 20 }}>
      {isAuth ?
        <>
          <Text style={{ fontSize: 50, fontWeight: 'bold', color: '#fff' }}>Logging</Text>
          <Text style={{ fontSize: 50, fontWeight: 'bold', color: '#fff' }}>you in...</Text>
        </> : <>
          <Text style={{ fontSize: 50, fontWeight: 'bold', color: '#fff' }}>Loading...</Text>
        </>
      }
      <ActivityIndicator
        size="large"
        color="#fff"
        style={{ marginTop: 20, alignSelf: 'flex-start' }}
      />
    </View>
  );
}