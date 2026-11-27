package com.writingassistantapp;

import android.os.Bundle;
import android.util.Log;

import androidx.appcompat.app.AppCompatActivity;

public class TargetActivity extends AppCompatActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // setContentView(R.layout.activity_target);

        // Get the data from the notification
        String title = getIntent().getStringExtra("title");
        String body = getIntent().getStringExtra("body");
        String imageUrl = getIntent().getStringExtra("imageUrl");

        Log.d("TargetActivity", "Title: " + title);
        Log.d("TargetActivity", "Body: " + body);
        Log.d("TargetActivity", "Image URL: " + imageUrl);

        // Perform the API call (you can use Retrofit, OkHttp, etc.)
        makeApiCall();
    }

    private void makeApiCall() {
        // Implement your API call here
        Log.d("TargetActivity", "API Call Triggered");
    }
}
