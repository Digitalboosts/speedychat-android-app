import React, { useEffect, useState } from 'react';

// third party libraries
import moment from 'moment';
import randomColor from 'randomcolor';
import { Image } from 'react-native-elements';
import { useDispatch, useSelector } from 'react-redux';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

// internal imports
import { AllFilesStyle } from './AllFiles.style';
import { paidTools } from '../../../../../assets/db';
import Icons from '../../../../components/icons/Icons';
import { HeaderTwo } from '../../../../components/atoms/headerTwo/HeaderTwo';
import { RootStackParamList } from '../../../../navigations/BottomNavigation';
import {
  deletePaidToolFiles,
  getAllPaidToolFiles,
  getAllTemp,
  textToPdf,
} from '../../../../redux/toolReducer/action';
import {
  View,
  Text,
  ToastAndroid,
  Alert,
  TouchableOpacity,
  ScrollView,
  TextInput,
  RefreshControl,
  ActivityIndicator,
  TouchableWithoutFeedback,
} from 'react-native';
import { SpinnerCompo } from '../../../../components/molecules/spinnerCompo/SpinnerCompo';
import {
  deleteAIToolsRes,
  getAllAITools,
  makeHumanizedContent,
  performUndetectableSeoAction,
} from '../../../../redux/fileReducer/action';
import useRefreshToken from '../../../../components/atoms/handleRefreshToken/useRefreshToken';
import useLogout from '../../../../hooks/useLogout';
import { Dispatch } from 'redux';
import Share from 'react-native-share';
import {
  responsiveFontSize,
  responsiveHeight,
  responsiveWidth,
} from 'react-native-responsive-dimensions';
import { walletBalance, walletTransactionHistory } from '../../../../redux/authReducer/action';
import { Circle, Path, Svg } from 'react-native-svg';
import { BlurView } from '@react-native-community/blur';
const humanizeIcon = require('../../../../../assets/images/humanizeIcon.png');


export default function AllFiles({ route }: any) {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [itemActionBoxStatus, setItemActionBoxStatus] = useState({});
  const [refreshing, setRefreshing] = useState(false);
  const { toolName, next } = route?.params;
  const { darkMode } = useSelector((store: any) => store.AppReducer);
  const { token, allMessage } = useSelector((store: any) => store.AuthReducer);
  const { resumeTemp } = useSelector((store: any) => store.ToolReducer);
  const [loading, setLoading] = useState(false);
  const [previousNext, setPreviousNext] = useState(next);
  const [selectedItems, setSelectedItems] = useState([]);
  const dispatch: Dispatch<any> = useDispatch();
  const { handleLogout } = useLogout();
  const refreshToken = useRefreshToken();

  const finalPaidToolList = () => {
    const activeToolsNames = allMessage
      .filter(tool => tool.status.toLowerCase() === 'active')
      .map(tool => tool.tool_name);

    return paidTools.filter(tool => {
      const toolNameLowerCase = tool.name.toLowerCase();
      return activeToolsNames.some(
        name => name.toLowerCase() === toolNameLowerCase,
      );
    });
  };

  // console.log('toolName:', toolName);
  // console.log('finalPaidToolList:', finalPaidToolList());

  const isToolActive = () => {
    const list = allMessage
      .filter(tool => tool.tool_name === toolName)
      .map(tool => tool.status === 'active');
    return list;
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const payload = {
          token: token.access,
          key: 'resume',
        };
        await dispatch(getAllTemp(payload));
      } catch (error: any) {
        if (error.response && error.response.status === 401) {
          try {
            const newToken = await refreshToken();
            const refreshedPayload = {
              token: newToken.access,
              key: 'resume',
            };
            await dispatch(getAllTemp(refreshedPayload));
          } catch (refreshError) {
            handleLogout();
          }
        }
      }
    };

    fetchData();

    return () => { };
  }, []);

  const {
    summaryAllFiles,
    resumeAllFiles,
    pptAllFiles,
    scannedToTextAllFiles,
    scannedToNativeAllFiles,
    humanizeContentAllFiles,
    undetectableSeoAllFiles,
  } = useSelector(store => store.ToolReducer) || {};
  const { allAIAssistantList } = useSelector(store => store.FileReducer);

  // console.log("pptAllFiles:", pptAllFiles)

  const paidToolAllFiles =
    toolName === 'Summarizer'
      ? summaryAllFiles
      : toolName === 'Resume Builder'
        ? resumeAllFiles
        : toolName === 'PPT Generator'
          ? pptAllFiles
          : toolName === 'Image to Text'
            ? scannedToTextAllFiles
            : toolName === 'Scanned To Native PDF'
              ? scannedToNativeAllFiles
              : toolName === 'Assured SEO'
                ? undetectableSeoAllFiles
                : toolName === 'Humanize Content'
                  ? humanizeContentAllFiles
                  : toolName === 'AI Assistant'
                    ? allAIAssistantList
                    : [];

  const filteredFiles =
    paidToolAllFiles?.data && paidToolAllFiles?.data?.length > 0
      ? paidToolAllFiles?.data.filter((file: any) =>
        file.file_name.toLowerCase().includes(searchQuery.toLowerCase()),
      ) || []
      : [];

  const renderFiles = searchQuery
    ? filteredFiles
    : paidToolAllFiles?.data || [];


  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();


  // On Refresh call all paid tool files and also ai assitant tools
  const onRefresh = async () => {
    setRefreshing(true);

    try {
      await handleApicall(token);
      await dispatch(getAllAITools({ token: token.access }));
    } catch (error: any) {
      if (error.response && error.response.status === 401) {
        try {
          const newToken = await refreshToken();
          await handleApicall(newToken);
          await dispatch(getAllAITools({ token: newToken.access }));
        } catch (refreshError) {
          console.error('Error refreshing token:', refreshError);
          handleLogout();
          return; // Exit early after logout
        }
      } else {
        console.error('Error occurred:', error);
        // Handle other errors appropriately
      }
    } finally {
      setRefreshing(false);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      handleApicall(token);
      dispatch(getAllAITools({ token: token.access }));
      return () => {
        // Cleanup code here
      };
    }, [token]),
  );

  const generateRandomColors = (count: any) => {
    return randomColor({
      count: count,
      luminosity: 'dark',
    });
  };

  // Generate random colors using useMemo
  const randomColors = React.useMemo(
    () => generateRandomColors(renderFiles.length),
    [renderFiles.length],
  );
  const formatCreatedAt = (createdAt: moment.MomentInput) => {
    // Convert the UTC time to local time
    const localTime = moment.utc(createdAt).local();

    // Format the local time to be readable, e.g., "YYYY-MM-DD HH:mm:ss" or any other format you prefer
    const formattedLocalTime = localTime.format("YYYY-MM-DD HH:mm:ss"); // adjust format as needed

    // console.log("Local Time:", formattedLocalTime);
    return formattedLocalTime;
  };

  useFocusEffect(
    React.useCallback(() => {
      if (previousNext) {
        setLoading(true);
        const timer = setTimeout(() => {
          handleApicall(token);
          setLoading(false);
          setPreviousNext(false)
        }, 5000);

        return () => clearTimeout(timer);
      }
    }, [next]),
  );

  // useFocusEffect(
  //   React.useCallback(() => {
  //     if (previousNext) {
  //       setLoading(true);
  //       const timer = setTimeout(async () => {
  //         // handleApicall(token);
  //         try {
  //           dispatch(getAllAITools({ token: token.access }));
  //           setLoading(false)
  //           setPreviousNext(false)
  //         } catch (err: any) {
  //           if (err.response && err.response.status === 401) {
  //             try {
  //               const newToken = await refreshToken();
  //               dispatch(getAllAITools({ token: newToken.access }));
  //               setLoading(false)
  //               setPreviousNext(false)
  //             } catch (err) {
  //               handleLogout();
  //             }
  //           }
  //         }
  //         setPreviousNext(false)
  //       }, 7000);

  //       // Cleanup function
  //       return () => clearTimeout(timer);
  //     }
  //   }, [token, dispatch, next]),
  // );

  useEffect(() => {
    let intervalId: NodeJS.Timeout;
  
    const fetchData = async () => {
      try {
        // Call your API
        await handleApicall(token);
        await dispatch(getAllAITools({ token: token.access }));
      } catch (error: any) {
        if (error.response && error.response.status === 401) {
          // If token is invalid, refresh it
          try {
            await refreshToken();
            // Retry fetch after token refresh
            await fetchData();
          } catch (refreshError) {
            console.error('Token refresh failed:', refreshError);
            // Handle token refresh failure
          }
        } else {
          console.error('Error occurred:', error);
        }
      }
    };
  
    const startPolling = (interval: number) => {
      intervalId = setInterval(async () => {
        const hasInProgress = paidToolAllFiles?.data?.some(
          (obj: { toolName: string; status: string }) =>
            obj.status === 'processing' || obj.status === 'failed',
        );
  
        if (hasInProgress) {
          await fetchData();
        } else {
          // Stop polling when no files are in progress
          clearInterval(intervalId);
        }
      }, interval); // Dynamic polling interval
    };
  
    // Determine the polling interval based on the tool name and status
    const determinePollingInterval = () => {
      const processingFile = paidToolAllFiles?.data?.find(
        (obj: { toolName: string; status: string }) => obj.status === 'processing'
      );
      console.log("processingFile:",processingFile)
  
      if (processingFile) {
        if (
          toolName === 'PPT Generator' ||
          toolName === 'Scanned To Native PDF'
        ) {
          return 7000; // 7 seconds for specific tools
        }
        return 2000; // 2 seconds for other tools
      }
      return null; // No polling needed if no file is in progress
    };
  
    const interval = determinePollingInterval();
    if (interval !== null) {
      startPolling(interval);
    }
  
    // Cleanup polling on component unmount
    return () => clearInterval(intervalId);
  }, [paidToolAllFiles, token]);
  

  const calculateTimeDifference = (createdAt: moment.MomentInput) => {
    // Convert the UTC time to local time
    const localTime = moment.utc(createdAt).local();

    // Format the local time to be readable, e.g., "YYYY-MM-DD HH:mm:ss" or any other format you prefer
    const formattedLocalTime = localTime.format("YYYY-MM-DD HH:mm:ss"); // adjust format as needed

    console.log("Local Time:", formattedLocalTime);
    return formattedLocalTime;
  };

  useEffect(() => {
    calculateTimeDifference("2024-11-04T13:40:20.332000");
  }, []);

  // console.log("toolNameForApi:", toolNameForApi);

  const handleApicall = async (accessToken: any) => {
    let toolNameForApi: string;
    switch (toolName) {
      case 'Summarizer':
        toolNameForApi = 'summarizer';
        break;
      case 'Resume Builder':
        toolNameForApi = 'resume_data';
        break;
      case 'PPT Generator':
        toolNameForApi = 'ppt_data';
        break;
      case 'Image to Text':
        toolNameForApi = 'scanned_to_text';
        break;
      case 'Scanned To Native PDF':
        toolNameForApi = 'scan_to_native';
        break;
      case 'Humanize Content':
        toolNameForApi = 'humanized_content';
        break;
      case 'Assured SEO':
        toolNameForApi = 'assured_seo';
        break;
      case 'AI Assistant':
        try {
          const aiToolsResponse = await dispatch(
            getAllAITools({ token: accessToken.access }),
          );
          setLoading(false);
          setPreviousNext(false)
        } catch (aiError: any) {
          if (aiError.response && aiError.response.status === 401) {
            // Attempt to refresh the token
            try {
              await refreshToken(); // Assuming refreshToken is a function that handles token refreshing
              // Retry dispatching getAllAITools after token refresh
              const refreshedAiToolsResponse = await dispatch(
                getAllAITools({ token: accessToken.access }),
              );
              setLoading(false);
              setPreviousNext(false)
              // Handle refreshed response
            } catch (refreshError) {
              console.error('Token refresh failed:', refreshError);
              // Handle token refresh failure
            }
          } else {
            console.error('Error occurred:', aiError);
            // Handle other errors
          }
        } finally {
          dispatch(walletBalance(token)),
            dispatch(walletTransactionHistory(token))
        }
        return;
      default:
        return;
    }
    console.log('toolNameForApi:', toolNameForApi);

    // setLoading(true);
    try {
      const res = await dispatch(
        getAllPaidToolFiles({ toolName: toolNameForApi, token: accessToken.access }),
      );
      console.log('allfile res:', res);
      setLoading(false);
      setPreviousNext(false)
    } catch (error: any) {
      if (error.response && error.response.status === 401) {
        try {
          const newToken: any = await refreshToken();
          await dispatch(
            getAllPaidToolFiles({ toolName: toolNameForApi, token: newToken.access }),
          );
          setLoading(false);
          setPreviousNext(false)
        } catch (refreshError) {
          console.error('Token refresh failed:', refreshError);
          // Handle token refresh failure
        }
      } else if (error.response && error.response.status === 502) {
        setLoading(false);
        ToastAndroid.showWithGravityAndOffset(
          'Our server is experiencing heavy traffic. Please be patient.',
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
      } else {
        Alert.alert('Something went wrong! Please try again');
      }
    } finally {
      dispatch(walletBalance(token)),
        dispatch(walletTransactionHistory(token))
    }
  };


  const confirmDelete = (_id: any) => {
    Alert.alert(
      'Delete',
      'Are you sure you want to delete?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Confirm', onPress: () => handleDelete([_id]) },
      ],
      { cancelable: false },
    );
  };

  const handleActionBox = (_id: string | number) => {
    // Close all previously opened action boxes
    const updatedStatus = Object.fromEntries(
      Object.entries(itemActionBoxStatus).map(([key, value]) => [key, false]),
    );

    // Toggle the action box status for the specific list item
    setItemActionBoxStatus({
      ...updatedStatus,
      [_id]: !itemActionBoxStatus[_id],
    });
  };

  const deselectItems = () => setSelectedItems([]);
  const closeActionBoxes = () => {
    // Close all action boxes
    setItemActionBoxStatus({});
    deselectItems();
  };

  const handleDelete = async (_id: any) => {
    let tool_name: string;

    switch (toolName) {
      case 'Summarizer':
        tool_name = 'summarizer';
        break;
      case 'Resume Builder':
        tool_name = 'resume_data';
        break;
      case 'PPT Generator':
        tool_name = 'ppt_data';
        break;
      case 'Image to Text':
        tool_name = 'scanned_to_text';
        break;
      case 'Scanned To Native PDF':
        tool_name = 'scan_to_native';
        break;
      case 'Humanize Content':
        tool_name = 'humanized_content';
        break;
      case 'Assured SEO':
        tool_name = 'assured_seo';
        break;
      case 'AI Assistant':
        try {
          const payloadAi = {
            id: _id,
            token: token.access,
          };
          console.log("hello:");
          let res = await dispatch(deleteAIToolsRes(payloadAi));
          if (res.status <= 201) {
            setSelectedItems([]);
            await dispatch(getAllAITools({ token: token.access }));
            ToastAndroid.showWithGravityAndOffset(
              res?.data?.msg,
              ToastAndroid.LONG,
              ToastAndroid.BOTTOM,
              25,
              50,
            );
          }
        } catch (error: any) {
          // Improved error handling
          console.log(error);
        } finally {
          setLoading(false); // Ensure loading state is reset
        }
        return;
      default:
        return;
    }

    setLoading(true);
    const payloadPaidTool = {
      tools_data_id: _id,
      filetype: tool_name,
      token: token,
    };

    try {
      let res = await dispatch(deletePaidToolFiles(payloadPaidTool));
      handleApicall(token);
      if (res.status <= 201) {
        setSelectedItems([]);
        ToastAndroid.showWithGravityAndOffset(
          res.data.msg,
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50,
        );
      }
    } catch (error: any) {
      // Error handling for the second try-catch block
      console.error(error);
    } finally {
      setLoading(false);
    }

    console.log("payloadPaidTool:", payloadPaidTool);
  };


  // screen = 'ScannedToNative'
  const handleUploadBtn = () => {
    let screen;
    if (toolName == 'Summarizer') {
      screen = 'Summarizer';
    } else if (toolName === 'Resume Builder') {
      screen = 'ResumeBuilder';
    } else if (toolName === 'PPT Generator') {
      screen = 'PPTGenerator';
    } else if (toolName === 'Image to Text') {
      screen = 'ScannedToText';
    } else if (toolName === 'AI Assistant') {
      screen = 'Assistant';
    } else if (toolName === 'Humanize Content') {
      screen = 'HumanizeContent';
    } else if (toolName === 'Assured SEO') {
      screen = 'UndetectableSeo';
    } else {
      screen = 'ScannedToNative';
    }

    navigation.navigate(screen);
  };

  const handlePausedResume = (ele: {
    template_name: any;
    resume_json: any;
    _id: any;
  }) => {
    const tempInfo = {
      name: ele.template_name,
    };

    const section = resumeTemp.find(
      (template: { name: any }) => template.name === ele.template_name,
    ).sections;

    navigation.navigate('ResumeReview', {
      tempInfo: tempInfo,
      formData: ele.resume_json,
      sections: section,
      docsId: ele._id,
      isOldResumeUploaded: true,
    });
  };

  const downloadAsPDF = (ele: { res_blob_url: any }) => {
    setLoading(true);
    const payload = {
      html_content: ele.res_blob_url,
    };

    // Dispatch textToPdf and handle its response
    const handleTextToPdfResponse = async () => {
      try {
        const res = await dispatch(textToPdf(payload, token));
        if (res.status <= 201) {
          setLoading(false);
          navigation.navigate('DownloadFile', {
            toolResponse: res.data,
            toolName: 'AI Assistant',
          });

          ToastAndroid.showWithGravityAndOffset(
            res.data.msg,
            ToastAndroid.LONG,
            ToastAndroid.BOTTOM,
            25,
            50,
          );
        } else if (res.response && res.response.status >= 400) {
          ToastAndroid.showWithGravityAndOffset(
            res.response.data.error,
            ToastAndroid.LONG,
            ToastAndroid.BOTTOM,
            25,
            50,
          );
        }
      } catch (error) {
        console.error('Error occurred:', error);
        // Handle other errors
      }
    };

    // Dispatch textToPdf and handle token refresh if needed
    handleTextToPdfResponse().catch(async error => {
      if (error.response && error.response.status === 401) {
        // Attempt to refresh the token
        try {
          await refreshToken(); // Assuming refreshToken is a function that handles token refreshing
          // Retry textToPdf after token refresh
          await handleTextToPdfResponse();
        } catch (refreshError) {
          console.error('Token refresh failed:', refreshError);
          // Handle token refresh failure
        }
      } else {
        console.error('Error occurred:', error);
        // Handle other errors
      }
    });
  };

  // console.log('listAllFile:', renderFiles);

  const handleOnPress = ele => {
    if (selectedItems.length) {
      return handleOnLongPress(ele._id);
    }

    toolName == 'AI Assistant' ||
      toolName == 'Humanize Content' ||
      toolName == 'Assured SEO'
      ? navigation.navigate('Output', {
        response: ele,
        toolName: toolName,
        // category: ele.file_name,
      })
      : ele.status === 'pause'
        ? handlePausedResume(ele)
        : navigation.navigate('Previewer', {
          toolResponse: ele,
          toolName: toolName,
        });
  };

  const handleOnLongPress = id => {
    if (selectedItems.includes(id)) {
      const newListItem = selectedItems.filter(fileId => fileId !== id);
      setSelectedItems(newListItem);
    } else {
      if (selectedItems.length >= 10) {
        ToastAndroid.show('Max selection limit reached', ToastAndroid.SHORT);
      } else {
        setSelectedItems([...selectedItems, id]);
      }
    }
  };

  // console.log('Selected:', selectedItems);

  const getSelected = (id: any) => selectedItems.includes(id);

  const handleBulkShare = async () => {
    const baseMessage = `You can click the below links to download the files:\n`;
    const urls = renderFiles
      .filter(file => selectedItems.includes(file._id))
      .map(file =>
        toolName === 'PPT Generator'
          ? file?.download_blob_url
          : file?.res_blob_url,
      );

    console.log('Filtered URLs:', urls);

    if (urls.length === 0) {
      alert('No files selected for sharing.');
      return;
    }

    const message = baseMessage + urls.join('\n');

    const shareOptions = {
      title: 'Share Files',
      message: message,
    };

    try {
      const result = await Share.open(shareOptions);
      console.log('Share result:', result);
    } catch (error) {
      console.log('Error while sharing:', error);
    }
  };

  const handleBulkDelete = () => {
    handleDelete(selectedItems);
  };

  return (
    <TouchableWithoutFeedback onPress={closeActionBoxes}>
      <View
        style={
          darkMode === false
            ? AllFilesStyle.container
            : AllFilesStyle.containerDark
        }>
        {/* ------------- HEADER -------------------------------- */}
        <View style={AllFilesStyle.heading}>
          <HeaderTwo heading={toolName} />
        </View>

        <View style={AllFilesStyle.searchContainer}>
          <TextInput
            style={AllFilesStyle.searchBar}
            placeholder="Search"
            onChangeText={text => setSearchQuery(text)}
            value={searchQuery}
          />
          <Icons name="search" />
        </View>

        <Text
          style={
            darkMode === false
              ? AllFilesStyle.homeHeading
              : AllFilesStyle.homeHeadingDark
          }>
          More Tools
        </Text>
        <ScrollView
          horizontal
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          removeClippedSubviews={true}
          style={AllFilesStyle.recentBoxContainer}>
          {finalPaidToolList()
            .slice(0, 5)
            .filter(({ name, id }) => name !== toolName && id !== 7)
            .map(({ name, icon, link }) => {
              return (
                <TouchableOpacity
                  key={name}
                  onPress={() =>
                    navigation.navigate('AllFiles', { toolName: name })
                  }>
                  <LinearGradient
                    colors={['#96E3D5', '#42ccb4']}
                    start={{ x: 1, y: 0 }}
                    end={{ x: 0, y: 1 }}
                    style={AllFilesStyle.recentBox}>
                    {/* <Text style={AllFilesStyle.recentBoxIcon}>{icon}</Text> */}
                    <View style={AllFilesStyle.imageContainer}>
                      <Image
                        source={icon}
                        style={AllFilesStyle.recentBoxIcon}
                      />
                    </View>
                    <Text style={AllFilesStyle.recentText}>{name}</Text>
                  </LinearGradient>
                </TouchableOpacity>
              );
            })}
        </ScrollView>

        <Text
          style={
            darkMode === false
              ? AllFilesStyle.homeHeading
              : AllFilesStyle.homeHeadingDark
          }>
          All Files:{' '}
          <Text style={{ fontWeight: '500', fontSize: responsiveFontSize(1.4) }}>
            {' '}
            (Files will be auto deleted 30 days after creation)
          </Text>
        </Text>

        <ScrollView
          style={AllFilesStyle.listContainer}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }>
          {renderFiles !== undefined && renderFiles.length > 0 ? (
            renderFiles
              ?.slice()
              ?.reverse()
              ?.map(
                (
                  ele: {
                    _id: React.Key | null | undefined;
                    text_response: string;
                    status: string;
                    file_name: string;
                    extension: string;
                    created_at: any;
                    progress_percentage:
                    | string
                    | number
                    | boolean
                    | React.ReactElement<
                      any,
                      string | React.JSXElementConstructor<any>
                    >
                    | Iterable<React.ReactNode>
                    | null
                    | undefined;
                  }, // Use the second parameter of map as the index
                  index: number,
                ) => {
                  const randomColorIndex = index % randomColors.length;
                  const listItemStyle = {
                    backgroundColor: randomColors[randomColorIndex],
                  };
                  return (
                    <View key={ele._id} style={AllFilesStyle.listBox}>
                      <View style={AllFilesStyle.listBoxTop}>
                        <TouchableOpacity
                          onLongPress={() => handleOnLongPress(ele._id)}
                          onPress={() => handleOnPress(ele)}
                          disabled={
                            ele.status !== 'completed' && ele.status !== 'pause'
                          }
                          style={AllFilesStyle.listLeft}>
                          <View
                            style={[
                              AllFilesStyle.listFirstLetter,
                              listItemStyle,
                              // {borderWidth:2, borderColor:'#42ccb4'}
                            ]}>
                            <Text
                              style={
                                darkMode === false
                                  ? AllFilesStyle.listFirstLetterText
                                  : AllFilesStyle.listFirstLetterTextDark
                              }>
                              {ele.file_name.charAt(0).toUpperCase()}
                            </Text>
                          </View>
                          <View style={AllFilesStyle.listLeftBox}>
                            <Text
                              style={
                                darkMode === false
                                  ? AllFilesStyle.fileName
                                  : AllFilesStyle.fileNameDark
                              }>
                              {/* {ele?.file_name?.slice(0, 30)} */}
                              {
                                toolName === 'Humanize Content'
                                  ? ele?.text_response
                                    ?.slice(0, 40)
                                    ?.charAt(0)
                                    .toUpperCase() + ele?.text_response?.slice(1, 30)
                                  : ele?.file_name
                                    ?.slice(0, 30)
                                    ?.charAt(0)
                                    .toUpperCase() + ele?.file_name?.slice(1, 30)

                              }
                            </Text>
                            <Text
                              style={
                                darkMode === false
                                  ? AllFilesStyle.fileExtension
                                  : AllFilesStyle.fileExtensionDark
                              }>
                              {toolName === 'AI Assistant' ||
                                toolName === 'Humanize Content' ||
                                toolName === 'Assured SEO'
                                ? "TXT"
                                : ele?.extension?.toUpperCase()}{' '}
                              | {formatCreatedAt(ele?.created_at)}
                            </Text>
                          </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                          style={AllFilesStyle.listRight}
                          onPress={() => handleActionBox(ele._id)}>
                          {/* Action Box */}
                          <View style={AllFilesStyle.actionIcon}>
                            <Svg
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              xmlns="http://www.w3.org/2000/svg"
                              aria-hidden="true"
                              role="img"
                            >
                              <Circle cx="12" cy="12" r="2" fill="grey" />
                              <Circle cx="12" cy="5" r="2" fill="grey" />
                              <Circle cx="12" cy="19" r="2" fill="grey" />
                            </Svg>
                          </View>
                          {/* color={darkMode == false ? '#1e1e1e' : '#42ccb4'} */}

                        </TouchableOpacity>
                      </View>
                      <TouchableOpacity
                        style={AllFilesStyle.listBoxBottom}
                      // onLongPress={() => handleOnLongPress(ele._id)}
                      // onPress={() => handleOnPress(ele)}
                      // disabled={
                      //   ele.status !== 'completed' && ele.status !== 'pause'
                      // }
                      >
                        <View style={AllFilesStyle.listBoxBottomLeft}>
                          <Text
                            style={
                              darkMode === false
                                ? AllFilesStyle.listBoxBottomText1
                                : AllFilesStyle.listBoxBottomText1Dark
                            }>
                            Status {'   '}{' '}
                          </Text>
                          <Text
                            style={[
                              AllFilesStyle.listBoxBottomText2,
                              {
                                color:
                                  ele.status == 'completed'
                                    ? '#42ccb4'
                                    : ele.status == 'processing'
                                      ? '#6376ff'
                                      : 'red',
                              },
                            ]}>
                            {ele.status?.charAt(0).toUpperCase() +
                              ele.status?.slice(1)}{' '}
                          </Text>

                          {ele.status == 'processing'}
                        </View>

                        <Text
                          style={[
                            AllFilesStyle.progressPercentage,
                            {
                              color: ele.progress_percentage === '100' ? '#42ccb4' : '#6376ff',
                              paddingBottom: 10, // Corrected this line
                            },
                          ]}
                        >
                          <Text style={{ paddingTop: 10 }}>
                            {ele.status === 'processing' && (
                              <ActivityIndicator size="small" color="#6376ff" />
                            )}
                          </Text>
                          <Text style={{ paddingBottom: 10 }}>
                            {ele.progress_percentage}%
                          </Text>
                        </Text>

                        {itemActionBoxStatus[ele._id] && (
                          <View style={AllFilesStyle.actionBox}>

                            <TouchableOpacity
                              onPress={() => {
                                toolName === 'AI Assistant' ||
                                  toolName === 'Humanize Content' ||
                                  toolName === 'Undetectable SEO'
                                  ? downloadAsPDF(ele)
                                  : navigation.navigate('DownloadFile', {
                                    toolResponse: ele,
                                    toolName: toolName,
                                  });
                              }}
                              style={{ flexDirection: 'row' }}
                              disabled={ele.status !== 'completed'} // Disable the button if status is not 'completed'
                            >
                              <Svg
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                                aria-hidden="true"
                                role="img"
                              >
                                <Path
                                  fill="#1e1e1e"
                                  d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2m3.69 11.86l-3 2.86a.5.5 0 0 1-.15.1a.5.5 0 0 1-.16.1a.94.94 0 0 1-.76 0a1 1 0 0 1-.33-.21l-3-3a1 1 0 0 1 1.42-1.42l1.29 1.3V8a1 1 0 0 1 2 0v5.66l1.31-1.25a1 1 0 0 1 1.38 1.45"
                                />
                              </Svg>
                              <Text
                                style={[
                                  AllFilesStyle.actionBoxText,
                                  {
                                    color:
                                      ele.status !== 'completed'
                                        ? 'grey'
                                        : '#1e1e1e',
                                  },
                                ]}>
                                Download
                              </Text>
                            </TouchableOpacity>
                            {/* <View style={{borderStyle: 'dashed', borderTopWidth: 0.8, borderColor:'#ccc'}}></View> */}
                            <TouchableOpacity
                              onPress={() => confirmDelete(ele._id)}
                              style={{ flexDirection: 'row' }}
                              disabled={ele.status === 'processing'}
                            >
                              <Svg
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                                aria-hidden="true"
                                role="img"
                              >
                                <Path
                                  fill="#ff5630"
                                  d="M3 6.386c0-.484.345-.877.771-.877h2.665c.529-.016.996-.399 1.176-.965l.03-.1l.115-.391c.07-.24.131-.45.217-.637c.338-.739.964-1.252 1.687-1.383c.184-.033.378-.033.6-.033h3.478c.223 0 .417 0 .6.033c.723.131 1.35.644 1.687 1.383c.086.187.147.396.218.637l.114.391l.03.1c.18.566.74.95 1.27.965h2.57c.427 0 .772.393.772.877s-.345.877-.771.877H3.77c-.425 0-.77-.393-.77-.877"
                                />
                                <Path
                                  fill="#ff5630"
                                  fillRule="evenodd"
                                  clipRule="evenodd"
                                  d="M11.596 22h.808c2.783 0 4.174 0 5.08-.886c.904-.886.996-2.339 1.181-5.245l.267-4.188c.1-1.577.15-2.366-.303-2.865c-.454-.5-1.22-.5-2.753-.5H8.124c-1.533 0-2.3 0-2.753.5s-.404 1.288-.303 2.865l.267 4.188c.185 2.906.277 4.36 1.182 5.245c.905.886 2.296.886 5.079.886m-1.35-9.811c-.04-.434-.408-.75-.82-.707c-.413.043-.713.43-.672.864l.5 5.263c.04.434.408.75.82.707c.413-.043.713-.43.672-.864zm4.329-.707c.412.043.713.43.671.864l-.5 5.263c-.04.434-.409.75-.82.707c-.413-.043-.713-.43-.672-.864l.5-5.263c.04-.434.409-.75.82-.707"
                                />
                              </Svg>
                              <Text style={AllFilesStyle.actionBoxText}>
                                Delete
                              </Text>
                            </TouchableOpacity>
                          </View>
                        )}
                      </TouchableOpacity>
                      {getSelected(ele._id) && (
                        <TouchableOpacity
                          onPress={() => handleOnPress(ele)}
                          style={AllFilesStyle.overLay}></TouchableOpacity>
                      )}
                      {ele.humanized_data && (
                        <View
                          style={{
                            backgroundColor: '#42ccb4',
                            height: responsiveWidth(3),
                            width: responsiveWidth(3),
                            position: 'absolute',
                            left: 0,
                            top: responsiveHeight(0.3),
                            borderRadius: 50,
                            justifyContent: 'center',
                            alignItems: 'center',
                            borderWidth: 1,
                            borderColor: '#42ccb4',
                          }}>
                        </View>
                      )}
                    </View>
                  );
                },
              )
          ) : (
            <Text
              style={
                darkMode == false
                  ? AllFilesStyle.noFilesText
                  : AllFilesStyle.noFilesTextDark
              }
            >
              No files available
            </Text>
          )}
        </ScrollView>

        <View style={AllFilesStyle.blourContainer}>
          <View style={AllFilesStyle.simulatedBlurBox}>
            <Text style={AllFilesStyle.text}>Please be patient—quality takes time to deliver</Text>
          </View>
        </View>

        {/* Floating Upload Button */}
        {selectedItems.length <= 0 && (
          <TouchableOpacity onPress={handleUploadBtn}>
            <LinearGradient
              colors={['#42ccb4', '#96E3D5']}
              style={AllFilesStyle.uploadBtn}>
              <Text style={AllFilesStyle.uploadBtnText}>+</Text>
            </LinearGradient>
          </TouchableOpacity>
        )}
        {/* Spinner Container */}
        {loading && <SpinnerCompo isVisible={loading} />}
        {selectedItems.length > 0 && (
          <View style={AllFilesStyle.actionContainer}>
            {toolName !== 'AI Assistant' &&
              toolName !== 'Humanize Content' &&
              toolName !== 'Undetectable SEO' && (
                <TouchableOpacity
                  onPress={handleBulkShare}
                  style={[
                    AllFilesStyle.actionBtnContainer,
                    { backgroundColor: '#42ccb4' },
                  ]}>
                  <Icons name="share" color="#fff" />
                </TouchableOpacity>
              )}
            <TouchableOpacity
              onPress={handleBulkDelete}
              style={[
                AllFilesStyle.actionBtnContainer,
                { backgroundColor: '#1e1e1e' },
              ]}>
              <Icons name="delete" color="#fff" />
            </TouchableOpacity>
          </View>
        )}
      </View>
    </TouchableWithoutFeedback>
  );
}
