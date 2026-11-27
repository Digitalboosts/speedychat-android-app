import { View, Text, TouchableOpacity, ToastAndroid, Alert } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';

import ImgToBase64 from 'react-native-image-base64';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/core';
import ImagePicker from 'react-native-image-crop-picker';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RichEditor, RichToolbar, actions } from 'react-native-pell-rich-editor';

// internal imports
import { TextEditorStyle } from './TextEditor.style';
import Icons from '../../../components/icons/Icons';
import { textToPdf } from '../../../redux/toolReducer/action';
import { Button } from '../../../components/atoms/button/Button';
import { RootStackParamList } from '../../../navigations/BottomNavigation';
import {
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { SpinnerCompo } from '../../../components/molecules/spinnerCompo/SpinnerCompo';

const handleHead1 = () => <Text style={{ color: '#ffffff' }}>H1</Text>;
const handleHead2 = () => <Text style={{ color: '#ffffff' }}>H2</Text>;
const handleHead3 = () => <Text style={{ color: '#ffffff' }}>H3</Text>;
const handleHead4 = () => <Text style={{ color: '#ffffff' }}>H4</Text>;
const handleHead5 = () => <Text style={{ color: '#ffffff' }}>H5</Text>;
const handleHead6 = () => <Text style={{ color: '#ffffff' }}>H6</Text>;

export default function TextEditor({ route }: any) {
  const toolName = route?.params?.tool;
  const desc = route?.params?.desc;
  const [contentHtml, setContentHtml] = useState('');
  const [loading, setLoading] = useState(false);
  const richText = useRef();
  const scrollViewRef = useRef(null);

  const { token, freeToken } = useSelector((store: any) => store.AuthReducer);
  const { darkMode } = useSelector((store: any) => store.AppReducer);
  useEffect(() => {
    if (richText.current) {
      richText.current.focusContentEditor();
      // setTimeout(() => {
      //   scrollViewRef.current.scrollToEnd({animated: true});
      // }, 500);
    }
  }, []);
  const dispatch = useDispatch();

  const pickImage = () => {
    ImagePicker.openPicker({
      width: 300,
      height: 300,
      cropping: true,
    }).then(image => {
      convertBase64(image);
    });
  };

  const convertBase64 = (image: any) => {
    ImgToBase64.getBase64String(image.path)
      .then((base64String: any) => {
        const str = `data:${image.mime};base64,${base64String}`;
        richText.current.insertImage(str);
      })
      .catch((err: any) => console.log(err));
  };

  const generatePDF = () => {
    if (contentHtml === '') {
      Alert.alert('Please write something to generate Pdf');
      return;
    }
    const finalcontenHtml = `

    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>
    </head>
    <body style="padding:50px">
        ${contentHtml}
    </body>
    </html>
    `;

    const payload = {
      html_content: finalcontenHtml,
    };

    setLoading(true);

    dispatch(textToPdf(payload, freeToken)).then(res => {
      setLoading(false);
      if (res.status <= 201) {
        navigation.navigate('DownloadFile', {
          toolResponse: res.data,
          toolName: toolName,
        });

        ToastAndroid.showWithGravityAndOffset(
          res.data.msg,
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
      } else if (res.response && res.response.status >= 400) {
        setLoading(false);
        ToastAndroid.showWithGravityAndOffset(
          res.response.data.error,
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
      }
    });
  };

  const EditorTools1 = () => {
    return (
      <View
        style={{
          paddingHorizontal: responsiveWidth(2),
          flexDirection: 'row',
          borderBottomWidth: 1,
          borderBottomColor: '#DADADA',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <RichToolbar
          style={{
            backgroundColor: '#1e1e1e',
          }}
          editor={richText}
          actions={[
            actions.heading1,
            actions.heading2,
            actions.heading3,
            actions.heading4,
            actions.heading5,
            actions.heading6,
            actions.code,
            actions.line,
            actions.setBold,
            actions.setItalic,
          ]}
          iconSize={16}
          iconTint="#ffffff"
          onPressAddImage={() => {
            pickImage();
          }}
          iconMap={{
            [actions.heading1]: handleHead1,
            [actions.heading2]: handleHead2,
            [actions.heading3]: handleHead3,
            [actions.heading4]: handleHead4,
            [actions.heading5]: handleHead5,
            [actions.heading6]: handleHead6,
          }}
        />
      </View>
    );
  };

  const EditorTools2 = () => {
    return (
      <View
        style={{
          paddingHorizontal: responsiveWidth(2),
          flexDirection: 'row',
          borderBottomColor: '#DADADA',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
        <RichToolbar
          style={{
            backgroundColor: '#1e1e1e',
          }}
          editor={richText}
          actions={[
            actions.alignLeft,
            actions.alignCenter,
            actions.alignRight,
            actions.insertBulletsList,
            actions.insertOrderedList,

            actions.setUnderline,
            actions.insertLink,
            actions.insertImage,
            actions.undo,
            actions.redo,
          ]}
          iconSize={16}
          iconTint="#ffffff"
          onPressAddImage={() => {
            pickImage();
          }}
        />
      </View>
    );
  };

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <SafeAreaView
      style={
        darkMode === false
          ? TextEditorStyle.container
          : TextEditorStyle.containerDark
      }>
      {/* HEADING CONTAINER */}
      <View style={TextEditorStyle.headingContainer}>
        <View style={TextEditorStyle.headingTop}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icons
              name="arrow-left"
              color={darkMode == false ? '#1e1e1e' : '#fff'}
            />
          </TouchableOpacity>
          <Text
            style={
              darkMode === false
                ? TextEditorStyle.heading
                : TextEditorStyle.headingDark
            }>
            {toolName}
          </Text>
        </View>
        {/* {desc} */}
        <Text
          style={
            darkMode === false
              ? TextEditorStyle.description
              : TextEditorStyle.descriptionDark
          }>
          Instantly convert and save your editable Text files into a PDF file
          format.
        </Text>
      </View>

      {/* PLAYGROUND */}

      <View style={TextEditorStyle.playgroundContainer}>
        {/* TOOLBAR CONTAINER */}
        <View style={TextEditorStyle.toolbar}>
          <EditorTools1 />
          <EditorTools2 />
        </View>
      </View>

      <KeyboardAwareScrollView
        style={TextEditorStyle.editorContainer}
        ref={scrollViewRef}
        // onContentSizeChange={() => {
        //   scrollViewRef.current.scrollToEnd({ animated: true });
        // }}
        >
        <RichEditor
          ref={richText}
          editorStyle={{
            backgroundColor: darkMode === false ? '#fff' : '#1e1e1e',
            color: darkMode === false ? '#1e1e1e' : '#fff',
          }}
          onChange={descriptionText => {
            setContentHtml(descriptionText);
          }}
          initialHeight={responsiveHeight(25)}
          style={{borderWidth: 0, marginBottom: responsiveHeight(2)}}
        />
      </KeyboardAwareScrollView>
      <View style={TextEditorStyle.btnContainer}>
        <Button text="Generate" onPress={generatePDF} />
      </View>
      {loading && <SpinnerCompo isVisible={loading} />}
    </SafeAreaView>
  );
}
