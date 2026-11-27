import {useSelector} from 'react-redux';
import {store} from '../../../redux/store';
import {accessTokenFromRefresh} from '../../../redux/authReducer/action';
import {Buffer} from 'buffer';
import AsyncStorage from '@react-native-async-storage/async-storage';

export function jwtDecode(token: any) {
  try {
    if (!token) return null;
    const parts = token.split('.');
    if (parts.length < 2) {
      throw new Error('Invalid token!');
    }

    const base64Url = parts[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const decoded = JSON.parse(Buffer.from(base64, 'base64').toString('utf-8'));
    return decoded;
  } catch (error) {
    throw error;
  }
}
export function isValidToken(accessToken: any) {
  if (!accessToken) {
    return false;
  }

  try {
    const decoded = jwtDecode(accessToken);

    if (!decoded || !('exp' in decoded)) {
      return false;
    }

    const currentTime = Date.now() / 1000;

    return decoded.exp > currentTime;
  } catch (error) {
    // console.error('Error during token validation:', error);
    return false;
  }
}

// ----------------------------------------------------------------------

export function tokenExpired(exp: any, refreshToken: any) {
  const currentTime = Date.now();
  const timeLeft = exp * 1000 - currentTime;
  // const refreshToken = token?.refresh;
  setTimeout(async () => {
    try {
      if (refreshToken) {
        // Get new access token using the refresh token
        const newAccessToken = await store.dispatch(
          accessTokenFromRefresh(refreshToken),
        );
        // Update the access token in local storage
        setLocal(newAccessToken.access, newAccessToken.refresh);

      } else {
        console.error('Refresh token is not available.');
        // Handle the case where the refresh token is not available, if needed
      }
    } catch (error) {
      console.error('Error while refreshing token:', error);
    }
  }, timeLeft);
}

export async function setLocal(accessToken: any, refreshToken: any) {
  try {
    if (accessToken) {
      const decodedToken = jwtDecode(accessToken);
      if (decodedToken && 'exp' in decodedToken) {
        tokenExpired(decodedToken.exp, refreshToken);
      } else {
        throw new Error('Invalid access token!');
      }
    } else {
    }
  } catch (error) {
    console.error('Error during set session:', error);
    throw error;
  }
}
