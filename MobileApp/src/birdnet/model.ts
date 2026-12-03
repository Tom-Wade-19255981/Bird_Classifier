import { loadTensorflowModel } from "react-native-fast-tflite";

/**
 * Loads the model from the device's storage
 * @returns the model
 */
export async function loadBirdNet() {
    const model = await loadTensorflowModel(
        require('../../assets/models/BirdNET_GLOBAL_6K_V2.4_Model_FP32.tflite'), []
    );

    console.log('INPUTS: ', JSON.stringify(model.inputs));
    console.log('OUTPUTS: ', JSON.stringify(model.outputs));

    return model;
}

const labels: string[] = require("../../assets/models/labels.json");

/**
 * Normalises a given score
 * @param score - Score of label supplied by BirdNET
 * @returns The score as a decimal value of the models' confidence
 */
function sigmoid(score: number) {
    return 1 / (1 + Math.exp(-score))
}

/**
 * Queries the provided model with a section of data and returns likely labels present in the audio
 * @param model - the model used to classify
 * @param audio - an ArrayBuffer of floats in range of -1 to +1
 * @param minConfidence - the minimum confidence a label is allowed to have to be considered
 * @param maxResults  - the maximum number of birds this function will return
 * @returns 
 */
export async function classify(model: any, audio: ArrayBuffer, minConfidence =0.5, maxResults = 5){
    const outputs = await model.run([audio]);

    //Get the scores from BirdNET output
    const scores = new Float32Array(outputs[0]);
    if (scores.length !== labels.length) {
        throw new Error("Model gave ${scores.length} scores but there are ${labels.length} labels");
    }

    const results = [];
    for (let i = 0; i < scores.length; i++) {
        //Add each label and its normalised confidence to array
        results.push({label: labels[i], confidence: sigmoid(scores[i])});
    }

    //Sort the results by most likely candidates
    results.sort((a, b) => b.confidence - a.confidence);

    //Return only the top N
    return results.filter(r => r.confidence >= minConfidence).slice(0, maxResults);
}
