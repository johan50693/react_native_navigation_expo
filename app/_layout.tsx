import { useFonts } from "expo-font";
import { Slot } from "expo-router";
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from "react";
import "./global.css";

SplashScreen.preventAutoHideAsync();

const rootLayout = () => {

    const [fontsLoaded, error] = useFonts ({
     'DancingScriptMedium': require('../assets/fonts/DancingScript-Medium.ttf'),
     'DancingScriptBold': require('../assets/fonts/DancingScript-Bold.ttf'),
     'DancingScriptRegular': require('../assets/fonts/DancingScript-Regular.ttf')   
    })

    useEffect(() => {

        if(error) throw error;

        if (fontsLoaded) {
            SplashScreen.hideAsync();
        }
    }, [fontsLoaded, error]);

    if(!fontsLoaded && !error) {
        return null;
    }

    return (
        <Slot />
    )
}

export default rootLayout;
