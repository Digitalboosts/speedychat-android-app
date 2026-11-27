package com.writingassistantapp;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.os.Build;
import android.os.Bundle;
import android.util.Log;
import android.widget.RemoteViews;

import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;

import com.facebook.react.ReactActivity;
import com.facebook.react.ReactInstanceManager;
import com.facebook.react.bridge.ReactContext;
import com.facebook.react.modules.core.DeviceEventManagerModule;
import com.facebook.react.ReactActivityDelegate;
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint;
import com.facebook.react.defaults.DefaultReactActivityDelegate;
import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.WritableMap;

import org.devio.rn.splashscreen.SplashScreen;

import java.util.Random;
import android.app.PendingIntent;
import android.content.Intent;

public class MainActivity extends ReactActivity {
    private static final String CHANNEL_ID = "notification_channel";
    public static String text = null; // Declare static variable to store text from widget

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        SplashScreen.show(this);
        super.onCreate(savedInstanceState);

        text = getIntent().getStringExtra("text");
        Log.d("WidgetText", "Received text from widget: " + text);
        // Check if the activity was opened from a notification
        if (getIntent().getExtras() != null) {
            // You can check for extras or flags here
            Log.d("MainActivity", "Opened from notification click");
        }

        createNotificationChannel();
        // showCustomNotification();
    }
    // If the activity is already running, this method will be called when the notification is clicked
    @Override
    public void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent); // Set the new intent

        // Handle the intent when the activity is already running
        if (intent.getExtras() != null) {
            Bundle extras = intent.getExtras();
            String route = null; // Declare a variable to hold the route
            String articleId = null;

            for (String key : extras.keySet()) {
                Object value = extras.get(key);
                Log.d("Extras", "Key: " + key + " | Type: " + value.getClass().getSimpleName() + " | Value: " + value);

                // Extract the "route" key value
                if (key.equals("route")) {
                    route = value.toString(); // Convert the value to String (if needed)
                    Log.d("route", "Received route: " + route);
                }
                if (key.equals("articleId")) {
                    articleId = value.toString(); // Convert the value to String (if needed)
                    Log.d("articleId", "Received articleId: " + articleId);
                }
            }

                    // Pass the "route" and "articleId" values to React Native
            if (route != null || articleId != null) {
                if (getReactInstanceManager().getCurrentReactContext() != null) {
                    WritableMap params = Arguments.createMap(); // Create a WritableMap to send multiple values
                    if (route != null) {
                        params.putString("route", route);
                    }
                    if (articleId != null) {
                        params.putString("articleId", articleId);
                    }
                    
                    getReactInstanceManager().getCurrentReactContext()
                        .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class)
                        .emit("navigateToRoute", params); // Pass the values to JS
                }
            }
        }
    }




    /**
     * Create a notification channel for Android 8.0 and above.
     */
    private void createNotificationChannel() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            CharSequence name = "Notification Channel";
            String description = "Channel for Writing Assistant App Notifications";
            int importance = NotificationManager.IMPORTANCE_DEFAULT;
            NotificationChannel channel = new NotificationChannel(CHANNEL_ID, name, importance);
            channel.setDescription(description);

            // Register the channel with the system
            NotificationManager notificationManager = getSystemService(NotificationManager.class);
            notificationManager.createNotificationChannel(channel);
        }
    }

    /**
     * Show a custom notification where the image appears in expanded view, and the title hovers on the image.
     */
    
    private void showCustomNotification() {
        int notificationId = new Random().nextInt(); // Generate a random notification ID

        // Load the large image that will appear when the notification is expanded
        Bitmap largeImage = BitmapFactory.decodeResource(getResources(), R.drawable.sample_image); // Use your image here

        // Set up the collapsed view (title only)
        NotificationCompat.Builder builder = new NotificationCompat.Builder(this, CHANNEL_ID)
                .setSmallIcon(R.drawable.ic_notification) // Replace with your app icon
                .setContentTitle("Writing Assistant Notification") // Collapsed title
                .setPriority(NotificationCompat.PRIORITY_DEFAULT)
                .setGroup(null) // Prevent grouping
                .setAutoCancel(true); // Remove the notification when clicked

        // Create the expanded view using RemoteViews
        RemoteViews expandedView = new RemoteViews(getPackageName(), R.layout.notification_expanded);
        expandedView.setImageViewBitmap(R.id.notification_image, largeImage); // Set the image dynamically if needed
        expandedView.setTextViewText(R.id.notification_title, "India's Bioeconomy Poised to Reach $300 Billion by 2030"); // Set title dynamically

        // Handle share button click in the expanded notification
        // Intent shareIntent = new Intent(Intent.ACTION_SEND);
        // shareIntent.setType("text/plain");
        // shareIntent.putExtra(Intent.EXTRA_TEXT, "Check out Writing Assistant!");

        // PendingIntent pendingShareIntent = PendingIntent.getActivity(this, 0, Intent.createChooser(shareIntent, "Share via"), PendingIntent.FLAG_UPDATE_CURRENT);
        // expandedView.setOnClickPendingIntent(R.id.share_layout, pendingShareIntent);

        // Add the expanded layout to the notification
        builder.setCustomBigContentView(expandedView);

        // Show the notification
        NotificationManagerCompat notificationManager = NotificationManagerCompat.from(this);
        notificationManager.notify(notificationId, builder.build());
    }

    /**
     * Returns the name of the main component registered from JavaScript. This is used to schedule
     * rendering of the component.
     */
    @Override
    protected String getMainComponentName() {
        return "writingAssistantApp";
    }

    /**
     * Returns the instance of the {@link ReactActivityDelegate}. Here we use a util class {@link
     * DefaultReactActivityDelegate} which allows you to easily enable Fabric and Concurrent React
     * (aka React 18) with two boolean flags.
     */
    @Override
    protected ReactActivityDelegate createReactActivityDelegate() {
        return new DefaultReactActivityDelegate(
                this,
                getMainComponentName(),
                // If you opted-in for the New Architecture, we enable the Fabric Renderer.
                DefaultNewArchitectureEntryPoint.getFabricEnabled());
    }
}