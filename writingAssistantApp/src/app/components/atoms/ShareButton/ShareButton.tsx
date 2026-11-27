import React from 'react';
import { Button, Share } from 'react-native';
import dynamicLinks from '@react-native-firebase/dynamic-links';

const ShareButton = ({ screenName }:any) => {
  const generateLink = async (screenName) => {
    try {
      const link = await dynamicLinks().buildShortLink({
        link: `https://speedychat.page.link/N8fh?screenName=${screenName}`,
        domainUriPrefix: 'https://speedychat.page.link',
        android: {
          packageName: 'com.writingassistantapp',
        },
      }, dynamicLinks.ShortLinkType.DEFAULT);
      return link;
    } catch (error) {
      throw error; // Throw error for better handling
    }
  };

  const shareProduct = async () => {
    try {
      const shortLink = await generateLink(screenName);
      Share.share({
        message: shortLink,
      });
    } catch (error) {
      // Handle sharing error if needed
    }
  };

  return <Button title="Share" onPress={shareProduct} />;
};

export default ShareButton;