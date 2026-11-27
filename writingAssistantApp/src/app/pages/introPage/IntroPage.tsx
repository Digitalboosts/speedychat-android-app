import React, {useRef, useState} from 'react';

// third party
import {useSelector} from 'react-redux';
import Swiper from 'react-native-swiper';
import {View, Text, Image} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {NativeStackScreenProps} from '@react-navigation/native-stack';

// internal imports
import {IntroPageStyle} from './IntroPage.style';
import {TwoButtons} from '../../components/molecules/twoButtons/TwoButtons';
import { RootStackParamList } from '../../interface/RootStackParamList.interface';

type IntroPageProps = NativeStackScreenProps<RootStackParamList, 'IntroPage'>;

export const IntroPage = ({navigation}: IntroPageProps) => {
  const swiperRef = useRef<Swiper>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const {darkMode} = useSelector((store: any) => store.AppReducer);

  const introPage = [
    {
      id: 1,
      image: require('../../../assets/images/slider-1.png'),
      heading: 'The best AI chatbot app of this century',
      description:
        'A Versatile open-source AI, based on NLP and ML, experts in giving responses to diverse queries.',
    },
    {
      id: 2,
      image: require('../../../assets/images/slider-2.png'),
      heading: 'Varoius AI Assistants to help you more',
      description:
        'SpeedyChat offers countless tools, your ultimate multi helper for immaculate assistance',
    },
    {
      id: 3,
      image: require('../../../assets/images/slider-3.png'),
      heading: 'Ramp up your productivity with premium tools ',
      description:
        'Revolutionize your workflow with top-tier, hassle-free premium tools for better outputs.',
    },
  ];

  const handleSkip = () => {
    navigation.navigate('Welcome', {
      name: 'Sourav',
    });
  };

  const handleNext = () => {
    if (currentIndex === introPage.length - 1) {
      navigation.navigate('Welcome');
    } else {
      swiperRef.current?.scrollBy(1);
    }
  };

  const handleSlideChange = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <SafeAreaView
      style={
        darkMode === false
          ? IntroPageStyle.container
          : IntroPageStyle.containerDark
      }>
      <Swiper
        ref={swiperRef}
        loop={false}
        showsButtons={false}
        dotStyle={IntroPageStyle.dot}
        activeDotStyle={IntroPageStyle.activeDot}
        onIndexChanged={handleSlideChange}
        style={IntroPageStyle.swiperItem}>
        {introPage?.map(({id, image, heading, description}) => (
          <View key={id}>
            <Image style={IntroPageStyle.image} source={image} />
            <View style={IntroPageStyle.textContainer}>
              <Text
                style={
                  darkMode === false
                    ? IntroPageStyle.heading
                    : IntroPageStyle.headingDark
                }>
                {heading}
              </Text>
              <Text
                style={
                  darkMode === false
                    ? IntroPageStyle.description
                    : IntroPageStyle.descriptionDark
                }>
                {description}
              </Text>
            </View>
          </View>
        ))}
      </Swiper>
      <View style={IntroPageStyle.buttonContainer}>
        <TwoButtons
          text1="Skip"
          onPress1={handleSkip}
          text2="Next"
          onPress2={handleNext}
        />
      </View>
    </SafeAreaView>
  );
};
