import { View, Text, Modal, TouchableOpacity } from 'react-native';

// third party libraries
import { ScratchCard } from 'rn-scratch-card';
import { Image } from 'react-native-elements';
import { useDispatch, useSelector } from 'react-redux';
import useRefreshToken from '../../../../../components/atoms/handleRefreshToken/useRefreshToken';
import { BlurView } from '@react-native-community/blur';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

// internal imports
import { ModalBoxStyle } from './ModalBox.style';
import { CouponStyle } from '../coupon/Coupon.style';
const creditsBg = require('../../../../../../assets/images/credits.jpg');
import { getScratchCard } from '../../../../../redux/authReducer/action';
const foreground = require('../../../../../../assets/images/scratch.webp');
import { RootStackParamList } from '../../../../../navigations/BottomNavigation';

// interface
interface IModalBox {
  visible: boolean;
  data: any;
  setModalVisible: any;
  handleScratch: any;
  scratchPercent: any;
}
export default function ModalBox({
  visible,
  data,
  setModalVisible,
  handleScratch,
  scratchPercent,
}: IModalBox) {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const dispatch = useDispatch();
  const refreshToken = useRefreshToken();
  const { token } = useSelector(store => store.AuthReducer);


  const handleNavigation = (data: any) => {
    setModalVisible(false);
    console.log("datazzdaa:", data)
    data.card_type  == 'null'
    ? null
    : navigation.navigate('OfferDetails', { couponDetails: data })
    dispatch(getScratchCard(token));
  };
  return (
    <Modal visible={visible} transparent={true}>
      <View style={ModalBoxStyle.modalContainer}>
        <BlurView
          style={ModalBoxStyle.blurView}
          blurType="dark"
          blurAmount={4}
        />
        <Text style={ModalBoxStyle.congratulationText}>
          Congraturaltions! {'\n'} You have won a scratch card
        </Text>
        <View style={ModalBoxStyle.modal}>
          <View key={data._id} style={ModalBoxStyle.modalScratchCardBox}>
            {scratchPercent[data._id] < 30 ? (
              <ScratchCard
                source={foreground}
                brushWidth={70}
                onScratch={event => handleScratch(event, data._id)}
                style={ModalBoxStyle.modalScratchCard}
              />
            ) : null}
            <View style={ModalBoxStyle.modalCouponCard}>
              {scratchPercent[data._id] > 1 && (
                <TouchableOpacity
                  style={[
                    CouponStyle.backgroundView,
                    { zIndex: data?.status == 'Scratched' ? 1 : 0 },
                  ]}
                  onPress={() => handleNavigation(data)}>
                  <View style={{ zIndex: -1 }}>
                    <Image
                      source={creditsBg}
                      style={CouponStyle.backgroundViewImg}
                    />
                  </View>
                  <View style={CouponStyle.textBox}>
                    {data.card_type == 'sponsored' ? (
                      <>
                        <Image
                          source={{ uri: data.icon }}
                          style={CouponStyle.companyLogo}
                        />
                        <Text style={CouponStyle.text1}>
                          {data.card_heading}
                        </Text>
                        <Text style={CouponStyle.text2}>{data.card_msg}</Text>
                      </>
                    ) : data.card_type == 'cashback' ? (
                      <>
                        <Text style={CouponStyle.text3}>{data.value}</Text>
                        <Text style={CouponStyle.text4}>Credit Cashback</Text>
                      </>
                    ) : (
                      <>
                        <Text style={CouponStyle.text3}>
                          Better luck next time
                        </Text>
                        <Text style={CouponStyle.text4}></Text>
                      </>
                    )}
                  </View>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
      </View>
      <Text
        style={ModalBoxStyle.closeBtn}
        onPress={async () => {
          try {
            await Promise.all([
              dispatch(getScratchCard(token))
            ]);
          } catch (error) {
            if (error.response.status == 401) {
              refreshToken().then(() => {
                dispatch(getScratchCard(token));
              })
            }
            else {

            }
          }
          setModalVisible(false);
        }}>
        X
      </Text>
    </Modal>
  );
}
