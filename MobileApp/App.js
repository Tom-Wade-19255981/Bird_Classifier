import { StatusBar } from 'expo-status-bar';
import { useState, useEffect, useRef } from 'react';
import { StyleSheet, 
    Text, 
    View,
    Button,
    TextInput
} from 'react-native';

import { NativeModules } from 'react-native';

import { convertWav } from './src/birdnet/convert_audio';
import { loadBirdNet, classify } from './src/birdnet/model';

const { BirdPython } = NativeModules;



export default function App() {
    const [outputHW, setOutputHW] = useState('');
    const [loadingHW, setLoadingHW] = useState(false);

    const [outputConv, setOutputConv] = useState('');
    const [loadingConv, setLoadingConv] = useState(false);

    //Define the reference for the model
    const modelRef = useRef(null);
    //Load the model into modelRef using react hook, needs to be changed
    useEffect(() => {
        loadBirdNet()
            .then(m => {modelRef.current = m;})
            .catch(e => console.error('Load failed: ', e))
    }, []);


    async function callPython() {
        setLoadingHW(true);
        setOutputHW("Calling Python...");

        try {
            const result = await BirdPython.helloWorld();
            setOutputHW(result);
            console.log("Python returned: ", result);
        } catch (error) {
            setOutputHW("Error: " + error.message);
            console.error("Python error", error);
        } finally {
            setLoadingHW(false);
        }
    }


    async function classifyBird() {
        setLoadingConv(true);
        setOutputConv("Calling Python...");

        try {
            const buffer = await convertWav();
            
            setOutputConv("Converted wav file.");

            if (!modelRef.current) throw new Error("Model not loaded yet");

            const top = await classify(modelRef.current, buffer);
            console.log(JSON.stringify(top));
            
            if (top.length >= 1) {
                console.log(typeof top[0]);
            }

            setOutputConv(
                top.length === 0
                    //Declare if no birds are identified
                    ? "No bird identified"
                    //Otherwise, for each element in 'top' results display its label and its confidence to output field
                    : top.map(result => {
                        const [scientific, common] = result.label.split("_");
                        return `${common} (${scientific}): ${(result.confidence*100).toFixed(1)}%`
                    }).join("\n")
            );

        } catch (error) {
            setOutputConv("Error: " + error.message);
            console.error("Python error", error);
        } finally {
            setLoadingConv(false);
        }
    }



    return (
        <View style={styles.container}>
            <Button
                title={loadingHW ? "Running Python..." : "Call HW"}
                onPress={callPython}
                disabled={loadingHW}
            />

            <Text>Python output: </Text>
            <TextInput
                value={outputHW}
                editable={false}
            />


            <Button
                title={loadingConv ? "Running Python..." : "Classify Bird"}
                onPress={classifyBird}
                disabled={loadingConv}
            />
            <Text>Python output:</Text>
            <Text> {outputConv} </Text>
            

            <StatusBar style="auto" />
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
