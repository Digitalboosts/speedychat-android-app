import { useDispatch, useSelector } from 'react-redux';
import { accessTokenFromRefresh } from '../../../redux/authReducer/action';

const useRefreshToken = () => {
  const dispatch = useDispatch();
  const { token } = useSelector(store => store.AuthReducer);

  const refreshToken = async () => {
    try {
      const newToken = await dispatch(accessTokenFromRefresh(token.refresh));
      return newToken;
    } catch (error) {
      throw error;
    }
  };

  return refreshToken;
};

export default useRefreshToken;