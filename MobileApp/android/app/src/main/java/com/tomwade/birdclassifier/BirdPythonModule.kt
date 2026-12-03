package com.tomwade.birdclassifier

import com.chaquo.python.Python
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod

class BirdPythonModule(reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext) {

    override fun getName() = "BirdPython"

    @ReactMethod
    fun helloWorld(promise: Promise) {
        try {
            val module = Python.getInstance().getModule("test_python")
            promise.resolve(module.callAttr("hello_world").toString())
        } catch (e: Exception) {
            promise.reject("PYTHON_ERROR", e.message, e)
        }
    }

    @ReactMethod
    fun convertWav(path: String, promise: Promise) {
        try {
            val module = Python.getInstance().getModule("convert_wav")
            promise.resolve(module.callAttr("wav_to_base64", path).toString())
        } catch (e: Exception) {
            promise.reject("PYTHON_ERROR", e.message, e)
        }

    }
}