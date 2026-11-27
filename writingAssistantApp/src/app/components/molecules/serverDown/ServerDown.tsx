import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import NetInfo from '@react-native-community/netinfo';

// third party libraries
import { useSelector } from 'react-redux';

// internal imports
import { Button } from '../../atoms/button/Button';
import NoInternet from './NoInternet';
import Icons from '../../icons/Icons';

export default function ServerDown({ checkServerStatus }: any) {
    const { darkMode } = useSelector((store: any) => store.AppReducer);

    const [isOffline, setIsOffline] = useState(false);
    const [serverDown, setServerDown] = useState(false);

    const handleRefresh = async () => {
        // Check network status
        const netInfo = await NetInfo.fetch();
        setIsOffline(!netInfo.isConnected);

        if (netInfo.isConnected) {
            // Call the server check function if the network is available
            const serverStatus = await checkServerStatus();
            setServerDown(!serverStatus); // Update serverDown based on API response
        }
    };

    useEffect(() => {
        // Listen for network status changes
        const unsubscribe = NetInfo.addEventListener(state => {
            setIsOffline(!state.isConnected);
        });

        const interval = setInterval(async () => {
            const netInfo = await NetInfo.fetch();
            if (!netInfo.isConnected) {
                setIsOffline(true);
            } else {
                setIsOffline(false);
                const serverStatus = await checkServerStatus();
                setServerDown(!serverStatus);
            }
        }, 60000);

        return () => {
            unsubscribe();
            clearInterval(interval);
        };
    }, [checkServerStatus]);

    // If offline, render NoInternet component, else show the server status
    if (isOffline) {
        return <NoInternet />;
    }


    return (
        <View style={darkMode == false ? styles.container : styles.containerDark}>
            <Icons name="wifioff" size={50} color={darkMode ? '#fff' : '#333'} />
            <Text style={darkMode == false ? styles.title : styles.titleDark}>Server Unavailable</Text>
            <Text style={darkMode == false ? styles.message : styles.messageDark}>We're experiencing technical issue.</Text>
            <Text style={darkMode == false ? styles.message : styles.messageDark}>Please check back soon.</Text>
            <View style={styles.buttonContainer}>
                <Button text="Retry Connection" onPress={handleRefresh} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f0f0f0',
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#333',
    },
    message: {
        fontSize: 18,
        textAlign: 'center',
        color: '#666',
        marginBottom: 5,
    },
    buttonContainer: {
        marginTop: 20,
        width: '80%',
        borderRadius: 10,
        overflow: 'hidden',
    },


    // ---------------- DARK MODE -------------------
    containerDark: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#1e1e1e',
        padding: 20,
    },
    titleDark: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
        color: '#fff',
    },
    messageDark: {
        fontSize: 18,
        textAlign: 'center',
        color: '#fff',
        marginBottom: 5,
    },
    buttonContainerDark: {
        backgroundColor: '#444', // Dark mode button color
    },
});
