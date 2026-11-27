import React, { useEffect, useState } from 'react';
import {
  View,
  ScrollView,
  Pressable,
  RefreshControl
} from 'react-native';

// third party libraries
import { Image } from 'react-native-elements';
import { useDispatch, useSelector } from 'react-redux';

// internal imports
import Coupon from './coupon/Coupon';
import ModalBox from './modalBox/ModalBox';
import { RewardsStyle } from './Rewards.style';
import { HeaderTwo } from '../../../../components/atoms/headerTwo/HeaderTwo';
const foreground = require('../../../.././../assets/images/scratch.webp');
import {
  getScratchCard,
  postScratchCardScratched,
} from '../../../../redux/authReducer/action';
import useRefreshToken from '../../../../components/atoms/handleRefreshToken/useRefreshToken';
import { Dispatch } from 'redux';
import useLogout from '../../../../hooks/useLogout';


export const Rewards = () => {
  const dispatch: Dispatch<any> = useDispatch();
  const refreshToken = useRefreshToken()
  const { handleLogout } = useLogout();

  const [modalVisible, setModalVisible] = useState(false);
  const { darkMode } = useSelector((store: any) => store.AppReducer);
  const { token, scratchCards } = useSelector((store: any) => store.AuthReducer);
  const [selectCard, setSelectCard] = useState({});
  const [scratchPercent, setScratchPercent] = useState({});
  const [refreshing, setRefreshing] = useState(false);

  const scratchCardsArray = [];
  for (let i = scratchCards.length - 1, j = 0; i >= 0; i--, j++) {
    scratchCardsArray[j] = scratchCards[i];
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        await Promise.all([
          dispatch(getScratchCard(token))
        ]);
      } catch (error: any) {
        if (error.response.status == 401) {
          try {
            const newToken = await refreshToken();
            dispatch(getScratchCard(newToken));
          } catch (error) {
            handleLogout();
          }
        }
      }
    };

    fetchData();

    const initialScratchPercent: any = {};
    if (scratchCards !== "No cards found for the specified criteria") {
      scratchCards.forEach((card: any) => {
        initialScratchPercent[card._id] = 0;
      });
    }
    
    setScratchPercent(initialScratchPercent);
  }, []);

  const handleScratch = async (event: any, id: any) => {
    const updatedScratchPercent: any = { ...scratchPercent };
    updatedScratchPercent[id] = event;
    setScratchPercent(updatedScratchPercent);
    if (event >= 30) {
      const payload = {
        token: token.access,
        id: id,
      };
      try {
        dispatch(postScratchCardScratched(payload));
        dispatch(getScratchCard(token));
      } catch (error: any) {
        if (error.response.status === 401) {
          try {
            const newToken = await refreshToken();
            dispatch(postScratchCardScratched(newToken));
            dispatch(getScratchCard(newToken));
          } catch (error: any) {
            handleLogout();
          }
        }
      }

    }
  };

  const handleSelectCard = (ele: any) => {
    setModalVisible(true);
    setSelectCard(ele);
  };
  const onRefresh = async () => {
    try {
      setRefreshing(true);
      dispatch(getScratchCard(token));
      setRefreshing(false);
    } catch (error) {
      try {
        const newToken = await refreshToken();
        dispatch(getScratchCard(newToken));
        setRefreshing(false);
      } catch (error) {
        handleLogout();
      }
      setRefreshing(false);
    }
  };



  return (
    <View
      style={
        darkMode === false ? RewardsStyle.container : RewardsStyle.containerDark
      }>
      <View style={RewardsStyle.heading}>
        <HeaderTwo
          heading={
            scratchCards !== "No cards found for the specified criteria"
              ? `${scratchCards.reduce((totalValue, card) => {
                if (card.status === "Redeemed") {
                  return totalValue + parseFloat(card.value);
                } else {
                  return totalValue;
                }
              }, 0).toFixed(2)} total rewards`
              : "0 total rewards"
          }
        />
      </View>

      <ScrollView refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }>
        <View style={RewardsStyle.scratchCardContainer}>
          {scratchCards !== "No cards found for the specified criteria" && scratchCards.slice().reverse().map((ele, index) => (
            <View key={index} style={RewardsStyle.scratchCardBox}>
              {ele.status === 'Unused' ? (
                <Pressable onPress={() => handleSelectCard(ele)}>
                  <Image source={foreground} style={RewardsStyle.scratchCard} />
                </Pressable>
              ) : (
                <View style={RewardsStyle.scratchCard}>
                </View>
              )}
              {ele.status !== 'Unused' && (
                <Coupon data={ele} />
              )}
            </View>
          ))}

        </View>
      </ScrollView>

      <ModalBox
        visible={modalVisible}
        data={selectCard}
        setModalVisible={setModalVisible}
        handleScratch={handleScratch}
        scratchPercent={scratchPercent}
      />
    </View>
  );
};
