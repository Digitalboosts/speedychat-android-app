import {StyleSheet} from 'react-native';

export const AuthModalStyle = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  blurView:{
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  modal: {
    height:'55%',
    width:'80%',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 40,
    borderRadius: 40,
    elevation: 5,
  },
  heading:{
    color:"#42CCB4",
    fontSize:25,
    fontWeight:'500',
    textAlign:'center'
  },
  text1:{
    textAlign:'center',
  }
});
