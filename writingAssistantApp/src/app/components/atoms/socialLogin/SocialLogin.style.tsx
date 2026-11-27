import { StyleSheet } from 'react-native';

export const SocialLoginStyle = StyleSheet.create({
  socialLoginContainer: {
    alignItems: 'center',
    paddingBottom: 10,
  },
  separator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#e4e4e4',
  },
  separatorText: {
    marginHorizontal: 10,
  },
  googleButton: {
    borderColor: '#e4e4e4',
    borderWidth: 1,
    paddingVertical: 10,
    borderRadius: 50,
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 15,
    width: '100%',
    justifyContent: 'center',
    gap: 15,
  },
  buttonIcon: {
    width: 30,
    height: 30,
  },
  googleText: {
    color:'black',
    fontWeight: 'bold',
    fontSize: 15,
  },

  // ------------------- DARK MODE -------------------
  separatorTextDark: {
    marginHorizontal: 10,
    color: '#fff',
  },
  googleTextDark: {
    fontWeight: 'bold',
    fontSize: 15,
    color: '#fff',
  },
  googleButtonDark: {
    borderColor: '#365450',
    borderWidth: 1,
    paddingVertical: 10,
    borderRadius: 50,
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 15,
    width: '100%',
    justifyContent: 'center',
    gap: 15,
  },
  separatorLineDark: {
    flex: 1,
    height: 1,
    backgroundColor: '#365450',
  },
});
