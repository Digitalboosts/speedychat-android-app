import React, { useEffect } from 'react';
import { Alert, BackHandler, Linking, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Button } from '../../../components/atoms/button/Button'; // Replace with your actual button component
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'; // Add react-native-vector-icons if not installed


interface AppUpdateProps {
    setUpdateRequire: (value: boolean) => void;
    forceUpdate: boolean;
}
export default function AppUpdate({ setUpdateRequire, forceUpdate }: AppUpdateProps) {
    const handleGoBack = () => {
        Alert.alert(
            'Exit App',
            'Do you want to exit the app?',
            [
                { text: 'Exit', onPress: () => BackHandler.exitApp() },
                { text: 'Update', onPress: handleUpdate },
            ],
            { cancelable: false }
        );
    };

    useEffect(() => {
        const backAction = () => {
            if (!forceUpdate) {
                handleClose();
            } else {
                Alert.alert(
                    'Exit App',
                    'Do you want to exit the app?',
                    [
                        { text: 'Exit', onPress: () => BackHandler.exitApp() },
                        { text: 'Update', onPress: handleUpdate },
                    ],
                    { cancelable: false }
                );
            }
            return true;
        };
    
        const backHandler = BackHandler.addEventListener(
            'hardwareBackPress',
            backAction
        );
    
        return () => backHandler.remove();
    }, [forceUpdate]);
    

    const handleUpdate = () => {
        Linking.openURL("https://play.google.com/store/apps/details?id=com.writingassistantapp")
    }
    
    const handleClose = ()=>{
        setUpdateRequire(false)
    }

    return (
        <View style={styles.container}>
            <View style={styles.modalContainer}>
                <View style={styles.modalContent}>
                    {!forceUpdate && <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
                        <Text style={styles.closeButtonText}>×</Text>
                    </TouchableOpacity>}
                    <Icon name="update" size={50} color="#4caf50" style={styles.icon} />
                    <Text style={styles.title}>Update Available</Text>
                    <Text style={styles.message}>
                        A new version of the app is available. Update now to enjoy the latest features and improvements!
                    </Text>
                    <View style={{ width: 300 }}>
                        <Button onPress={handleUpdate} text="Update Now" customStyle={styles.button} />
                    </View>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.7)', // Dim background
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContainer: {
        // backgroundColor: 'rgba(0, 0, 0, 0.7)',
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        backgroundColor: '#ffffff',
        borderRadius: 10,
        padding: 20,
        width: '85%',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    closeButton: {
        position: 'absolute',
        top: 10,
        right: 10,
        zIndex: 1,
        backgroundColor: '#fff', // Optional: background for better visibility
        borderRadius: 15,
        width: 30,
        height: 30,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 3, // Adds shadow for Android
    },
    closeButtonText: {
        fontSize: 20,
        color: '#333',
        lineHeight: 30,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    icon: {
        marginBottom: 10,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
    },
    message: {
        fontSize: 14,
        color: '#666',
        textAlign: 'center',
        marginBottom: 20,
        lineHeight: 20,
    },
    button: {
        marginTop: 20,
        width: '100%',
    },
});
