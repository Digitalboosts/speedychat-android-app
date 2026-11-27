import { useDispatch } from 'react-redux';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { logoutAction } from '../redux/authReducer/action';
import { Alert } from 'react-native';
import { removeFileFromStore } from '../redux/fileReducer/action';
import { removeToolFromStore } from '../redux/toolReducer/action';

const useLogout = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();

  // const handleGoogleSignOut = async () => {
  //   try {
  //     await GoogleSignin.revokeAccess();
  //     await GoogleSignin.signOut();
  //   } catch (error) {
  //     console.error('Error signing out from Google', error);
  //   }
  // };

  // const performLogout = () => {
  //   handleGoogleSignOut();
  //   dispatch(logoutAction());
  //   dispatch(removeFileFromStore());
  //   dispatch(removeToolFromStore());
  //   navigation.dispatch(
  //     CommonActions.reset({
  //       index: 0,
  //       routes: [{ name: 'Main' }],
  //     }),
  //   );
  // };

  const handleLogout = () => {
    // Alert.alert(
    //   '',
    //   'Your session has expired. Please log in again.',
    //   [
    //     { text: 'Ok', onPress: () => performLogout() },
    //   ],
    //   { cancelable: false }
    // );
    // performLogout();
  };
  
  return { handleLogout };
};

export default useLogout;
