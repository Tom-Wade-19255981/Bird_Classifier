import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, 
    Text, 
    View,
    Button,
    TextInput
} from 'react-native';

import { NativeModules } from 'react-native';
const { BirdPython } = NativeModules;




export default function App() {
    const [output, setOutput] = useState('');
    const [loading, setLoading] = useState(false);

    async function callPython() {
        setLoading(true);
        setOutput("Calling Python...")

        try {
            const result = await BirdPython.helloWorld();
            setOutput(result);
            console.log("Python returned: ", result);
        } catch (error) {
            setOutput("Error: " + error.message);
            console.error("Python error", error);
        } finally {
            setLoading(false);
        }
    }

    return (
        <View style={styles.container}>
            <Button
                title={loading ? "Running Python..." : "Call Python"}
                onPress={callPython}
                disabled={loading}
            />

            <Text>Python output: </Text>
            <TextInput>
                value={output}
                editable={false}
            </TextInput>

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
