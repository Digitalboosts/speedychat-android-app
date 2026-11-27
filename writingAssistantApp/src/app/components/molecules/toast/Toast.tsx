import React, { useEffect } from 'react';
import { ToastAndroid } from 'react-native';

interface IToast {
  message: string;
  duration?: number;
  gravity?: number;
  xOffset?: number;
  yOffset?: number;
}
export const Toast = ({ message, duration, gravity, xOffset, yOffset }: IToast) => {
  useEffect(() => {
    ToastAndroid.showWithGravityAndOffset(
      message,
      duration || ToastAndroid.SHORT,
      gravity || ToastAndroid.BOTTOM,
      xOffset || 0,
      yOffset || 0,
    );
  }, [message, duration, gravity, xOffset, yOffset]);

  return null;
};
