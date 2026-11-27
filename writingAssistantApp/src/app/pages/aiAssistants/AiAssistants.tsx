import React, {useEffect, useState, useRef} from 'react';

// third party libraries
import {useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {View, Text, ScrollView, FlatList, TouchableOpacity} from 'react-native';

// internal imports
import {category} from '../../../assets/db';
import {AiAssistantsStyle} from './AiAssistantsStyle.style';
import {HeaderTwo} from '../../components/atoms/headerTwo/HeaderTwo';
import {CategoryBox} from '../../components/atoms/categoryBox/CategoryBox';
import {CategoryButton} from '../../components/atoms/categoryButton/CategoryButton';
import {RootStackParamList} from '../../interface/RootStackParamList.interface';
import LoginModal from '../../components/molecules/loginModal/LoginModal';

export const AiAssistants = ({route}: any) => {
  const {allMessage, isAuth} = useSelector(store => store.AuthReducer);
  const inactiveObjects = allMessage.filter(item => item.status !== 'active');

  const [activeCategory, setActiveCategory] = useState('All');
  const [filteredData, setFilteredData] = useState(category);
  const {darkMode} = useSelector((store: any) => store.AppReducer);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const handleCloseModal = () => {
    setIsModalVisible(false); // This will hide the modal
  };

  console.log('inactiveObjects:', inactiveObjects);

  const scrollViewRef = useRef<ScrollView>(null);

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  useEffect(() => {
    const categoryAssitant = route.params?.category || 'All';
    setActiveCategory(categoryAssitant);
    if (categoryAssitant === 'All') {
      setFilteredData(category);
    } else {
      const selectedCategoryData = category.find(
        cat => cat.name === categoryAssitant,
      );
      console.log('selectedCategoryData:', selectedCategoryData);
      setFilteredData(selectedCategoryData ? [selectedCategoryData] : []);
    }
  }, [route.params?.category]);

  const handleCategoryPress = (categoryName: string, index: number) => {
    setActiveCategory(categoryName);
    if (categoryName === 'All') {
      setFilteredData(category);
    } else {
      let selectedCategory = category.find(cat => cat.name === categoryName);
      console.log('selectedCategory:', selectedCategory);
      // console.log("matches:",matches)
      // const finalList = selectedCategory.list.find(subList =>subList.name === )
      setFilteredData(selectedCategory ? [selectedCategory] : []);
    }
  };

  const handleBoxClick = (name: string, desc: String) => {
    isAuth
      ? navigation.navigate('Form', {category: name, desc: desc})
      : setIsModalVisible(true);
  };

  return (
    <>
      <View
        style={
          darkMode === false
            ? AiAssistantsStyle.container
            : AiAssistantsStyle.containerDark
        }>
        {/* HEADING */}
        <View style={AiAssistantsStyle.heading}>
          <HeaderTwo heading="AI Assistant" />
          <TouchableOpacity
            onPress={() =>
              isAuth
                ? navigation.navigate('AllFiles', {toolName: 'AI Assistant'})
                : setIsModalVisible(true)
            }
            style={AiAssistantsStyle.viewAllBtn}>
            <Text style={AiAssistantsStyle.viewAllBtnText}>View Files</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          ref={scrollViewRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          style={AiAssistantsStyle.categoryBtns}>
          <CategoryButton
            text="All"
            isActive={activeCategory === 'All'}
            onPress={() => handleCategoryPress('All', 0)}
          />
          {category?.map(({name}, index) => (
            <CategoryButton
              key={name}
              text={name}
              isActive={activeCategory === name}
              onPress={() => handleCategoryPress(name, index + 1)}
            />
          ))}
        </ScrollView>

        {filteredData.length === 1 ? (
          <FlatList
            style={AiAssistantsStyle.singleCategoryBoxContainer}
            data={filteredData}
            keyExtractor={item => item.id.toString()}
            renderItem={({item}) => (
              <View key={item.id} style={AiAssistantsStyle.categoryBox}>
                <View style={AiAssistantsStyle.singleSubCategoryBox}>
                  {item.list?.map(({id, icon, name, desc}) => (
                    <CategoryBox
                      onPress={() => handleBoxClick(name, desc)}
                      key={id}
                      id={id}
                      icon={icon}
                      heading={name}
                      desc={desc.slice(0, 50)}
                      customStyle={{
                        container: AiAssistantsStyle.categoryContainer,
                      }}
                    />
                  ))}
                </View>
              </View>
            )}
          />
        ) : (
          <ScrollView
            showsVerticalScrollIndicator={false}
            style={AiAssistantsStyle.categoryBoxContainer}>
            {filteredData?.map(({id, name, list}, index) => {
              const isLastItem = index === filteredData.length - 1;
              return (
                <View
                  key={id}
                  style={[
                    AiAssistantsStyle.categoryBoxAll,
                    isLastItem && AiAssistantsStyle.lastBox,
                  ]}>
                  <View style={AiAssistantsStyle.categoryHeading}>
                    <Text
                      style={
                        darkMode === false
                          ? AiAssistantsStyle.categoryHeadingText
                          : AiAssistantsStyle.categoryHeadingTextDark
                      }>
                      {name}
                    </Text>
                    <TouchableOpacity
                      style={AiAssistantsStyle.categoryHeadingBtn}
                      onPress={() => handleCategoryPress(name, 0)}>
                      <Text
                        style={{
                          color: darkMode === false ? '#1e1e1e' : '#42ccb4',
                        }}>
                        View
                      </Text>
                    </TouchableOpacity>
                  </View>
                  <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={AiAssistantsStyle.subCategoryBox}>
                    {list?.map(({id, icon, name, desc}) => {
                      return (
                        <CategoryBox
                          key={id}
                          onPress={() => handleBoxClick(name, desc)}
                          id={id}
                          icon={icon}
                          heading={name}
                          desc={desc}
                        />
                      );
                    })}
                  </ScrollView>
                </View>
              );
            })}
          </ScrollView>
        )}
      </View>
      <LoginModal
        visible={isModalVisible}
        onClose={handleCloseModal}
        heading="Login to continue"
        desc="Log in or sign up to access 100+ AI Assistant tools"
      />
    </>
  );
};
