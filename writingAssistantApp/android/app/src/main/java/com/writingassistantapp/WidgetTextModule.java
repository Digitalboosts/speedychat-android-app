// WidgetTextModule.java
package com.writingassistantapp;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.Callback;

public class WidgetTextModule extends ReactContextBaseJavaModule {

    public WidgetTextModule(ReactApplicationContext reactContext) {
        super(reactContext);
    }

    @Override
    public String getName() {
        return "WidgetTextModule";
    }

    @ReactMethod
    public void getText(Callback successCallback) {
        String textFromWidget = MainActivity.text;
        successCallback.invoke(textFromWidget);
    }
    @ReactMethod
    public void clearText() {
        MainActivity.text = null;
}
}
