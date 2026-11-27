import React from 'react';
import type { PropsWithChildren } from 'react';
import Icon from 'react-native-vector-icons/FontAwesome5';
import Icon5 from 'react-native-vector-icons/FontAwesome';
import Icon6 from 'react-native-vector-icons/FontAwesome6';
import Entypo from 'react-native-vector-icons/Entypo';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';


type IconsProps = PropsWithChildren<{
  name: any;
  color?: string;
  size?: any;
  onPress?: () => void;
}>;

const Icons = ({ name, color, size, onPress }: IconsProps) => {
  switch (name) {
    case 'arrow-split-vertical':
      return (
        <Icon6 name="folder-tree" color={color} size={size} onPress={onPress} />
      );
    case 'whatsapp':
      return (
        <Icon name="whatsapp" color={color} size={size} onPress={onPress} />
      );
    case 'settings':
      return <Icon name="cog" color={color} size={size} onPress={onPress} />;
    case 'thumbs-up':
      return (
        <Icon name="thumbs-up" color={color} size={size} onPress={onPress} />
      );

    case 'arrow-right':
      return (
        <Icon name="chevron-right" color={color} size={16} onPress={onPress} />
      );
    case 'arrow-left':
      return (
        <Icon name="arrow-left" color={color} size={16} onPress={onPress} />
      );
    case 'arrow-down':
      return (
        <Icon name="angle-down" color={color} size={16} onPress={onPress} />
      );
    case 'arrow-up':
      return <Icon name="angle-up" color={color} size={16} onPress={onPress} />;

    case 'history':
      return <Icon name="box-open" color={color} size={20} onPress={onPress} />;
    case 'manage-history':
      return (
        <Icon name="manage-history" color={color} size={20} onPress={onPress} />
      );
    case 'update':
      return (
        <MaterialIcons
          name="update"
          color={color}
          size={20}
          onPress={onPress}
        />
      );
    case 'account':
      return <Icon name="user" color={color} size={16} onPress={onPress} />;
    case 'security':
      return <Icon name="key" color={color} size={16} onPress={onPress} />;
    case 'language':
      return <Icon name="language" color={color} size={16} onPress={onPress} />;
    case 'eye':
      return <Icon name="eye" color={color} size={16} onPress={onPress} />;
    case 'help':
      return (
        <Icon name="hire-a-helper" color={color} size={16} onPress={onPress} />
      );
    case 'privacy':
      return <Icon name="lock" color={color} size={16} onPress={onPress} />;
    case 'about':
      return (
        <Icon name="address-card" color={color} size={16} onPress={onPress} />
      );
    case 'logout':
      return (
        <Icon name="door-open" color={color} size={16} onPress={onPress} />
      );
    case 'check':
      return <Icon name="check" color={color} size={16} onPress={onPress} />;
    case 'contact':
      return (
        <Icon name="headphones" color={color} size={20} onPress={onPress} />
      );
    case 'whatsapp':
      return <Icon name="whatsapp" color={color} size={20} onPress={onPress} />;
    case 'instagram':
      return (
        <Icon name="instagram" color={color} size={20} onPress={onPress} />
      );
    case 'minus':
      return (
        <AntDesign name="minus" color={color} size={size} onPress={onPress} />
      );
    case 'plus':
      return (
        <AntDesign name="plus" color={color} size={size} onPress={onPress} />
      );
    case 'facebook':
      return <Icon name="facebook" color={color} size={20} onPress={onPress} />;
    case 'twitter':
      return <Icon name="twitter" color={color} size={20} onPress={onPress} />;
    case 'website':
      return <Icon name="globe" color={color} size={20} onPress={onPress} />;
    case 'upload':
      return (
        <Icon name="paperclip" color={color} size={18} onPress={onPress} />
      );
    case 'send':
      return (
        <Icon name="paper-plane" color={color} size={20} onPress={onPress} />
      );
    case 'stop':
      return <Icon name="stop" color={color} size={16} onPress={onPress} />;
    case 'email':
      return (
        <Icon5 name="envelope" color={color} size={16} onPress={onPress} />
      );
    case 'pause':
      return (
        <Icon5 name="pause" color={color} size={16} onPress={onPress} />
      );
    case 'play':
      return (
        <Icon5 name="play" color={color} size={16} onPress={onPress} />
      );
    case 'compass':
      return (
        <Icon6 name="compass" color={color} size={size} onPress={onPress} />
      );
    case 'bookmark':
      return (
        <MaterialIcons name="bookmark" color={color} size={20} onPress={onPress} />
      );
    case 'bookmark-border':
      return (
        <MaterialIcons name="bookmark-border" color={color} size={20} onPress={onPress} />
      );
    case 'hide':
      return (
        <Icon name="eye-slash" color={color} size={16} onPress={onPress} />
      );
    case 'show':
      return <Icon name="eye" color={color} size={16} onPress={onPress} />;
    case 'unhide':
      return <Icon name="eye" color={color} size={20} onPress={onPress} />;
    case 'moon':
      return <Icon name="moon" color={color} size={20} onPress={onPress} />;
    case 'edit':
      return <Icon name="pen" color={color} size={size} onPress={onPress} />;
    case 'search':
      return <Icon name="search" color={color} size={size} onPress={onPress} />;
    case 'delete':
      return <Icon name="trash" color={color} size={size} onPress={onPress} />;
    case 'wifioff':
      return <MaterialIcons name="signal-wifi-off" color={color} size={size} onPress={onPress} />;
    case 'folder-delete':
      return (
        <MaterialIcons
          name="folder-delete"
          color={color}
          size={size}
          onPress={onPress}
        />
      );
    case 'wallet':
      return (
        <SimpleLineIcons
          name="wallet"
          color={color}
          size={size}
          onPress={onPress}
        />
      );
    case 'download':
      return (
        <Icon name="download" color={color} size={size} onPress={onPress} />
      );
    case 'share':
      return <Icon5 name="share" color={color} size={size} onPress={onPress} />;
    case 'copy':
      return <Icon name="copy" color={color} size={size} onPress={onPress} />;
    case 'refresh':
      return (
        <Icon5 name="rotate-left" color={color} size={size} onPress={onPress} />
      );

    case 'share':
      return <Icon name="share" color={color} size={size} onPress={onPress} />;
    case 'chat':
      return (
        <Icon name="comment-dots" color={color} size={20} onPress={onPress} />
      );
    case 'assistant':
      return <Icon name="qrcode" color={color} size={20} onPress={onPress} />;
    case 'home':
      return (
        <Icon name="house-user" color={color} size={size} onPress={onPress} />
      );
    case 'user-group':
      return (
        <Icon6 name="user-group" color={color} size={16} onPress={onPress} />
      );
    case 'three-dots':
      return (
        <Icon name="ellipsis-v" color={color} size={size} onPress={onPress} />
      );
    case 'info-circle':
      return (
        <Icon name="info-circle" color={color} size={size} onPress={onPress} />
      );
    case 'circle-with-cross':
      return (
        <Entypo
          name="circle-with-cross"
          color={color}
          size={size}
          onPress={onPress}
        />
      );
    case 'tools':
      return <Icon name="wrench" color={color} size={20} onPress={onPress} />;
    case 'explore':
      return <Icon name="compass" color={color} size={20} onPress={onPress} />;
    case 'expand':
      return <Icon name="expand" color={color} size={16} onPress={onPress} />;
    default:
      return null;
  }
};

export default Icons;
