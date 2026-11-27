import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Linking, ScrollView } from 'react-native';

// third party libraries
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

// internal imports
import { faq } from '../../../../assets/db';
import { HelpCenterStyle } from './HelpCenter.style';
import Icons from '../../../components/icons/Icons';
import { HeaderTwo } from '../../../components/atoms/headerTwo/HeaderTwo';
import Accordion from '../../../components/molecules/accordion/Accordion';
import { RootStackParamList } from '../../../interface/RootStackParamList.interface';

// interface
interface ITabPage {
  title: string;
  isSelected: boolean;
  onPress: () => void;
}
const TabPage = ({ title, isSelected, onPress }: ITabPage) => {
  const { darkMode } = useSelector((store: any) => store.AppReducer);
  return (
    <TouchableOpacity
      style={
        isSelected
          ? darkMode === false
            ? HelpCenterStyle.tabPageSelected
            : HelpCenterStyle.tabPageSelectedDark
          : darkMode === false
            ? HelpCenterStyle.tabPage
            : HelpCenterStyle.tabPageDark
      }
      onPress={onPress}>
      <Text
        style={
          darkMode === false
            ? { color: isSelected ? '#42ccb4' : '#1e1e1e' }
            : { color: isSelected ? '#42ccb4' : '#fff' }
        }>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const FAQPage = () => {
  return (
    <ScrollView style={HelpCenterStyle.faqContainer}>
      <View>
        {faq?.map(({ question, answer, id }) => {
          return <Accordion key={id} question={question} answer={answer} />;
        })}
      </View>
    </ScrollView>
  );
};

const ContactUsPage = () => {
  const { darkMode } = useSelector((store: any) => store.AppReducer);

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleContactUs = () => {
    navigation.navigate('ContactUs');
  };

  const openInstagram = () => {
    const instagramURL = 'https://www.instagram.com/speedychat_official/';
    Linking.openURL(instagramURL);
  };

  const openFacebook = () => {
    const facebookURL =
      'https://www.facebook.com/profile.php?id=61554899445290';
    Linking.openURL(facebookURL);
  };

  const openTwitter = () => {
    const twitterURL = 'https://x.com/SpeedyChat_';
    Linking.openURL(twitterURL);
  };

  const openWebsite = () => {
    const websiteURL = 'https://speedychat.io/';
    Linking.openURL(websiteURL);
  };

  return (
    <View style={HelpCenterStyle.contactContainer}>
      <TouchableOpacity
        style={
          darkMode === false
            ? HelpCenterStyle.contactCard
            : HelpCenterStyle.contactCardDark
        }
        onPress={handleContactUs}>
        <Icons name="contact" color="#42ccb4" />
        <Text
          style={
            darkMode === false
              ? HelpCenterStyle.contactText
              : HelpCenterStyle.contactTextDark
          }>
          Contact Us
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={
          darkMode === false
            ? HelpCenterStyle.contactCard
            : HelpCenterStyle.contactCardDark
        }
        onPress={openInstagram}>
        <Icons name="instagram" color="#42ccb4" />
        <Text
          style={
            darkMode === false
              ? HelpCenterStyle.contactText
              : HelpCenterStyle.contactTextDark
          }>
          Instagram
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={
          darkMode === false
            ? HelpCenterStyle.contactCard
            : HelpCenterStyle.contactCardDark
        }
        onPress={openFacebook}>
        <Icons name="facebook" color="#42ccb4" />
        <Text
          style={
            darkMode === false
              ? HelpCenterStyle.contactText
              : HelpCenterStyle.contactTextDark
          }>
          Facebook
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={
          darkMode === false
            ? HelpCenterStyle.contactCard
            : HelpCenterStyle.contactCardDark
        }
        onPress={openTwitter}>
        <Icons name="twitter" color="#42ccb4" />
        <Text
          style={
            darkMode === false
              ? HelpCenterStyle.contactText
              : HelpCenterStyle.contactTextDark
          }>
          Twitter
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={
          darkMode === false
            ? HelpCenterStyle.contactCard
            : HelpCenterStyle.contactCardDark
        }
        onPress={openWebsite}>
        <Icons name="website" color="#42ccb4" />
        <Text
          style={
            darkMode === false
              ? HelpCenterStyle.contactText
              : HelpCenterStyle.contactTextDark
          }>
          Website
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export const HelpCenter = () => {
  const { darkMode } = useSelector((store: any) => store.AppReducer);

  const [selectedTab, setSelectedTab] = useState('FAQ');

  return (
    <View>
      <View
        style={
          darkMode === false
            ? HelpCenterStyle.container
            : HelpCenterStyle.containerDark
        }>
        <View style={HelpCenterStyle.heading}>
          <HeaderTwo heading="Help Center" />
        </View>

        {/* Tab Bar */}
        <View style={HelpCenterStyle.tabContainer}>
          <TabPage
            title="FAQ"
            isSelected={selectedTab === 'FAQ'}
            onPress={() => setSelectedTab('FAQ')}
          />
          <TabPage
            title="Contact Us"
            isSelected={selectedTab === 'ContactUs'}
            onPress={() => setSelectedTab('ContactUs')}
          />
        </View>

        {selectedTab === 'FAQ' ? <FAQPage /> : <ContactUsPage />}
      </View>
    </View>
  );
};
