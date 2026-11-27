import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ImageBackground,
} from 'react-native';
import React, {useEffect, useState} from 'react';

// third party libraries
import {useSelector} from 'react-redux';
import {Image} from 'react-native-elements';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';

// internal imports
import {ToolsStyle} from './Tools.style';
import {freeTools, paidTools} from '../../../assets/db';
import {HeaderTwo} from '../../components/atoms/headerTwo/HeaderTwo';
import {RootStackParamList} from '../../navigations/BottomNavigation';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import LoginModal from '../../components/molecules/loginModal/LoginModal';
const moreToolsBoxBgImg = require('../../../assets/images/moreToolsBoxBgImg.webp');

export default function Tools() {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [isModalVisible, setIsModalVisible] = useState(false);

  const handleCloseModal = () => {
    setIsModalVisible(false); // This will hide the modal
  };

  const {darkMode} = useSelector((store: any) => store.AppReducer);
  const {allMessage, isAuth} = useSelector((store: any) => store.AuthReducer);

  const finalPaidToolList = () => {
    // Filter active tools from activeStatus array
    const activeToolsNames = allMessage
      .filter((tool: any) => tool.status.toLowerCase() === 'active')
      .map((tool: any) => tool.tool_name);

    // Filter active tools from paidToolList
    return paidTools.filter(tool => {
      const toolNameLowerCase = tool.name.toLowerCase();
      return activeToolsNames.some(
        (name: any) => name.toLowerCase() === toolNameLowerCase,
      );
    });
  };
  const finalFreeToolList = () => {
    // Filter active tools from activeStatus array
    const activeToolsNames = allMessage
      .filter((tool: any) => tool.status.toLowerCase() === 'active')
      .map((tool: any) => tool.tool_name);

    // Filter active tools from paidToolList
    return freeTools.filter(tool => {
      const toolNameLowerCase = tool.name.toLowerCase();
      return activeToolsNames.some(
        (name: any) => name.toLowerCase() === toolNameLowerCase,
      );
    });
  };

  useEffect(() => {
    console.log("hello:",finalFreeToolList())
  },[])

  return (
    <>
      <View
        style={
          darkMode === false ? ToolsStyle.container : ToolsStyle.containerDark
        }>
        {/* ------------- HEADER -------------------------------- */}
        <View style={ToolsStyle.heading}>
          <HeaderTwo heading="Tools" />
        </View>

        {/* TOOLS LIST */}

        <ScrollView>
          {/* PAID TOOLS LIST */}
          <Text
            style={
              darkMode === false
                ? ToolsStyle.toolHeading
                : ToolsStyle.toolHeadingDark
            }>
            PREMIUM TOOLS
          </Text>
          <ScrollView
            style={ToolsStyle.paidTools}
            horizontal
            showsVerticalScrollIndicator={false}
            showsHorizontalScrollIndicator={false}
            removeClippedSubviews={true}>
            {finalPaidToolList().map(({id, name, desc, icon, link}) => {
              return (
                <TouchableOpacity
                  key={id}
                  onPress={() => {
                    if (link) {
                      isAuth
                        ? navigation.navigate(link)
                        : setIsModalVisible(true);
                    }
                  }}
                  style={ToolsStyle.mainContainer}>
                  <ImageBackground
                    source={moreToolsBoxBgImg}
                    resizeMode="cover"
                    style={ToolsStyle.moreToolBox}
                    imageStyle={{
                      top: responsiveHeight(-1),
                      left: responsiveWidth(12),
                      right: 0,
                      bottom: 0,
                      width: responsiveWidth(28),
                      height: responsiveWidth(27.5),
                      borderTopRightRadius: 25,
                    }}>
                    {/* <Text style={ToolsStyle.moreToolsIcon}>{icon}</Text> */}
                    <View style={ToolsStyle.imageContainer}>
                      <Image source={icon} style={ToolsStyle.moreToolsImage} />
                    </View>
                    <View>
                      <Text
                        style={
                          darkMode === false
                            ? ToolsStyle.moreToolsHeading
                            : ToolsStyle.moreToolsHeadingDark
                        }>
                        {name}
                      </Text>
                      <Text
                        style={
                          darkMode === false
                            ? ToolsStyle.moreToolsDesc
                            : ToolsStyle.moreToolsDescDark
                        }>
                        {desc}
                      </Text>
                    </View>
                  </ImageBackground>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* FREE TOOLS LIST */}

          <View
            style={
              darkMode === false
                ? ToolsStyle.freeToolsContainer
                : ToolsStyle.freeToolsContainerDark
            }>
            <Text
              style={
                darkMode === false
                  ? ToolsStyle.toolHeading
                  : ToolsStyle.toolHeadingDark
              }>
              YOUR GO-TO TOOLS
            </Text>
            <View style={ToolsStyle.freeTools}>
              {finalFreeToolList().map(({id, name, desc, icon}) => {
                return (
                  <TouchableOpacity
                    key={id}
                    onPress={() =>
                      navigation.navigate(
                        name === 'Text to PDF' ? 'TextEditor' : 'UploadFile',
                        {tool: name, desc: desc},
                      )
                    }
                    style={ToolsStyle.freeToolBox}>
                    <View style={ToolsStyle.freeTool}>
                      <Image style={ToolsStyle.freeToolIcon} source={icon} />
                    </View>
                    <Text
                      style={
                        darkMode === false
                          ? ToolsStyle.freeToolText
                          : ToolsStyle.freeToolTextDark
                      }>
                      {name.replace(' ', '\n')}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </ScrollView>
      </View>
      <LoginModal
        visible={isModalVisible}
        onClose={handleCloseModal}
        heading="Login to continue"
        desc="Log in or sign up to access premium AI tools, your files and more"
      />
    </>
  );
}
