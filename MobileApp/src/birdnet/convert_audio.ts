import { toByteArray } from 'base64-js';
import { Asset } from 'expo-asset';
import { NativeModules } from 'react-native';

const { BirdPython } = NativeModules;

/**
 * Convert a wav file (currently hard coded) into an array of floats
 * @returns an array of floats in range -1 to +1
 */
export async function convertWav():  Promise<ArrayBuffer> {
    console.log("Converting wav...");
    //Download the wav file into devices' cache
    const asset = Asset.fromModule(require("../../assets/test/birdsong_test.wav"));
    await asset.downloadAsync();

    //Strip 'file://' from URI path as Python doesn't expect it
    const path = decodeURI((asset.localUri ?? asset.uri).replace("file://", ""));

    console.log(".wav path: ", path);

    //Collect base64 representation from Python
    const b64 = await BirdPython.convertWav(path);
    const bytes = toByteArray(b64);
    const buffer = bytes.buffer.slice(
        bytes.byteOffset, 
        bytes.byteOffset + bytes.byteLength
    );

    return buffer as ArrayBuffer;
}