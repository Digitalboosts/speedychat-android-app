import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icons from '../../../../components/icons/Icons';
import {useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../../../../interface/RootStackParamList.interface';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import {DraftManagerViewStyle} from './DraftManageView.style';

export const DraftManagerView = () => {
  const [drafts, setDrafts] = useState([]);
  const [loadingId, setLoadingId] = useState(null);
  const [isWidgetRoute, setIsWidgetRoute] = useState(false);
  const {darkMode} = useSelector((store: any) => store.AppReducer);

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  // Load drafts from AsyncStorage
  useEffect(() => {
    const fetchDrafts = async () => {
      try {
        const savedDrafts = await AsyncStorage.getItem('drafts');
        setDrafts(savedDrafts ? JSON.parse(savedDrafts) : []);
      } catch (error) {
        console.error('Error loading drafts:', error);
      }
    };
    fetchDrafts();
  }, []);

  // Delete a draft
  const handleDeleteDraft = async id => {
    const updatedDrafts = drafts.filter(draft => draft.id !== id);
    setDrafts(updatedDrafts);
    await AsyncStorage.setItem('drafts', JSON.stringify(updatedDrafts));
  };
  console.log('updatedDrafts:', drafts);


  // Render individual draft item
  const renderDraftItem = ({item: draft}) => {
    const truncateText = (text: any, maxLength: any) => {
      return text.length > maxLength ? `${text.slice(0, maxLength)}...` : text;
    };

    return (
      <View style={ darkMode == false ?  DraftManagerViewStyle.draftItem : DraftManagerViewStyle.draftItemDark}>
        <View style={DraftManagerViewStyle.draftHeader}>
          <View style={{flex: 1}}>
            <Text style={ darkMode == false ? DraftManagerViewStyle.draftTitle : DraftManagerViewStyle.draftTitleDark}>
              {truncateText(draft.title, 15)}
            </Text>
            <Text style={ darkMode == false ? DraftManagerViewStyle.draftSubText :  DraftManagerViewStyle.draftSubTextDark}>
              {draft.number_of_slide} slides
            </Text>
          </View>
          <View style={DraftManagerViewStyle.buttonRow}>
            <TouchableOpacity
              style={ darkMode == false ? DraftManagerViewStyle.reviewButton :  DraftManagerViewStyle.reviewButtonDark}
              onPress={() =>
                navigation.navigate('PPTGenerator', {draftId: draft.id})
              }>
              {loadingId === draft.id ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={DraftManagerViewStyle.buttonText}>
                  Review & Process
                </Text>
              )}
            </TouchableOpacity>
            <Icons
              name="delete"
              size={20}
              color= {darkMode ?  "#aaa" : '#1e1e1e'}
              onPress={() => handleDeleteDraft(draft.id)}
            />
          </View>
        </View>
      </View>
    );
  };

  return (
    <View
      style={
        darkMode === false
          ? DraftManagerViewStyle.container
          : DraftManagerViewStyle.containerDark
      }>
      <View
        style={{
          flexDirection: 'row',
          gap: responsiveWidth(3),
          alignItems: 'center',
          paddingBottom: responsiveHeight(2),
        }}>
        <TouchableOpacity
          onPress={() =>
            isWidgetRoute ? navigation.replace('Main') : navigation.goBack()
          }>
          <Icons
            name="arrow-left"
            size={24}
            color={darkMode ? '#fff' : '#1e1e1e'}
          />
        </TouchableOpacity>
        <Text
          style={{
            fontSize: responsiveFontSize(2.3),
            color: darkMode ? '#fff' : '#1e1e1e',
          }}>
          Draft Manager - All Drafts
        </Text>
      </View>

      <View style={DraftManagerViewStyle.listContainer}>
        {drafts.length === 0 ? (
          <Text style={DraftManagerViewStyle.emptyMessage}>
            No drafts available
          </Text>
        ) : (
          <FlatList
            data={drafts}
            renderItem={renderDraftItem}
            keyExtractor={item => item.id.toString()}
          />
        )}
      </View>
    </View>
  );
};
