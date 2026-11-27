package com.writingassistantapp;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.os.Build;
import android.util.Log;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import java.io.IOException;
import java.io.UnsupportedEncodingException;
import java.net.MalformedURLException;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.Random;
import java.util.UUID;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import android.widget.RemoteViews;
import java.net.URLDecoder;

public class NotificationBroadcastReceiver extends BroadcastReceiver {

    private void createNotificationChannel(Context context, String channelId) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            CharSequence name = "Notification Channel";
            String description = "Channel for Writing Assistant App Notifications";
            int importance = NotificationManager.IMPORTANCE_HIGH;

            // Create the notification channel
            NotificationChannel channel = new NotificationChannel(channelId, name, importance);
            channel.setDescription(description);

            // Register the channel with the system
            NotificationManager notificationManager = context.getSystemService(NotificationManager.class);
            if (notificationManager != null) {
                notificationManager.createNotificationChannel(channel);
            }
        }
    }


private void showNotification(Context context, String title, String body, Bitmap largeImage, String imageUrl, String channelId, String articleId) {
    int notificationId = new Random().nextInt();

    // Log messages for debugging
    Log.d("FCM Notification", "imageUrl: " + imageUrl);
    Log.d("notificationId", "notification: " + notificationId);

    // Create the notification channel
    createNotificationChannel(context, channelId);

    // Intent to open the app when the notification is clicked
    Intent intent = new Intent(context, MainActivity.class);
    intent.putExtra("route", "SingleArticle");
    intent.putExtra("articleId", articleId);
    intent.addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP);

    PendingIntent pendingIntent = PendingIntent.getActivity(
        context,
        0,
        intent,
        PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE
    );

    // Create custom RemoteViews for expanded notification
    RemoteViews expandedView = new RemoteViews(context.getPackageName(), R.layout.notification_expanded);
    expandedView.setImageViewBitmap(R.id.notification_image, largeImage);
    expandedView.setTextViewText(R.id.notification_title, title);
    // expandedView.setTextViewText(R.id.notification_body, body);

    // Build the notification
    NotificationCompat.Builder builder = new NotificationCompat.Builder(context, channelId)
            .setSmallIcon(R.drawable.ic_notification)  // Notification icon
            .setContentTitle(title)
            .setContentText(body)
            .setAutoCancel(true)
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setContentIntent(pendingIntent)  // Set the PendingIntent
            .setCustomBigContentView(expandedView)  // Set custom expanded view
            .setOnlyAlertOnce(false)  // Ensure each notification triggers an alert
            .setGroup(UUID.randomUUID().toString())
            .setGroupSummary(false); // Prevent summary notification

    // Show the notification
    NotificationManagerCompat notificationManager = NotificationManagerCompat.from(context);
    notificationManager.notify(notificationId, builder.build());
}


@Override
public void onReceive(Context context, Intent intent) {
    // Extract data from the intent, such as title, body, encodedImageUrl, etc.
    String title = intent.getStringExtra("title");
    String body = intent.getStringExtra("body");
    String encodedImageUrl = intent.getStringExtra("imageUrl");
    final String[] imageUrl = {null}; // Declare as an array to bypass the final/effectively final restriction
    Log.e("Notification", "Unsupported encoding exception for URL decoding: " + encodedImageUrl);

    if (encodedImageUrl != null) {
        try {
            imageUrl[0] = encodedImageUrl;
        } catch (Exception e) {
            Log.e("Notification", "Unsupported encoding exception for URL decoding: " + encodedImageUrl, e);
        }
    }


    String channelId = intent.getStringExtra("channelId");
    String articleId = intent.getStringExtra("articleId");

    // Log the image URL for debugging purposes
    Log.d("Notification", "Decoded Image URL: " + imageUrl[0]);

    // Create a background thread to fetch the image
    ExecutorService executor = Executors.newSingleThreadExecutor();
    executor.execute(() -> {
        Bitmap largeImage = null;
        try {
            if (imageUrl[0] != null && !imageUrl[0].isEmpty()) {
                URL url = new URL(imageUrl[0]);
                largeImage = BitmapFactory.decodeStream(url.openStream());
            }
        } catch (MalformedURLException e) {
            e.printStackTrace();
            Log.e("Notification", "Malformed URL: " + imageUrl[0]);
        } catch (IOException e) {
            e.printStackTrace();
            Log.e("Notification", "Error fetching image from URL: " + imageUrl[0]);
        }

        // If no image is fetched, use a default one
        if (largeImage == null) {
            largeImage = BitmapFactory.decodeResource(context.getResources(), R.drawable.sample_image);
        }

        // Call showNotification method to display the notification
        showNotification(context, title, body, largeImage, imageUrl[0], channelId, articleId);
    });
}
}