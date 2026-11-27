package com.writingassistantapp;

import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.os.Build;
import android.util.Log;

import androidx.annotation.NonNull;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;

import com.google.firebase.messaging.FirebaseMessagingService;
import com.google.firebase.messaging.RemoteMessage;

import java.util.Map;
import java.util.Random;
import android.widget.RemoteViews;

import java.net.URL;
import java.net.MalformedURLException;
import java.io.IOException;
import java.util.UUID;
import android.app.PendingIntent;
import android.content.Intent;

public class MyFirebaseMessagingService extends FirebaseMessagingService {

    // @Override
    // public void onMessageReceived(@NonNull RemoteMessage remoteMessage) {
    //     Log.d("FCM", "onMessageReceived called");
    //     super.onMessageReceived(remoteMessage);

    //     Log.d("FCM Data", "Data Payload: " + remoteMessage.getData());
    //     Log.d("FCM Data", "Notification Payload: " + remoteMessage.getNotification());
    //     Log.d("getdatasize", "Size: " + remoteMessage.getData().size());    
    //     String uniqueChannelId = "notification_channel_" + UUID.randomUUID().toString();

    //     if (remoteMessage.getData().size() > 0) {
    //         // Extract data from the payload
    //         String title = remoteMessage.getData().get("title");
    //         String body = remoteMessage.getData().get("body");
    //         String imageUrl = remoteMessage.getData().get("image");
    //         String articleId = remoteMessage.getData().get("articleId");
    //         // Log.d("remoteMessageWithsmaller0 NotificationremoteMessageWithsmaller0", "title: ");
    //         Log.d("remoteMessagess Notificationss", "title: " + title);
    //         // Log.d("remoteMessage Notification", "body: " + body);
    //         // Log.d("remoteMessage Notification", "imageUrl: " + imageUrl);
    //         // Log.d("remoteMessage Notification", "articleId: " + articleId);
    //         // Log.d("remoteMessage Notification", "uniqueChannelId: " + uniqueChannelId);
    //         createNotificationChannel(uniqueChannelId);

    //         // Show the notification
    //         showNotification(title, body, imageUrl, uniqueChannelId,articleId);
    //         //  Log.d("after show notification");
    //         Log.d("afterrrr Notificationafterrrr", "title: ");
    //     }
    // }
    
@Override
public void onMessageReceived(@NonNull RemoteMessage remoteMessage) {
    // Check if the message contains a data payload
        String channelId = "notification_channel_" + UUID.randomUUID().toString();

    if (remoteMessage.getData().size() > 0) {
        String title = remoteMessage.getData().get("title");
        String body = remoteMessage.getData().get("body");
        String imageUrl = remoteMessage.getData().get("imageUrl");
        String articleId = remoteMessage.getData().get("articleId");

        Intent broadcastIntent = new Intent(this, NotificationBroadcastReceiver.class);
        broadcastIntent.setAction("com.writingassistantapp.NOTIFICATION");
        broadcastIntent.putExtra("title", title);
        broadcastIntent.putExtra("body", body);
        broadcastIntent.putExtra("imageUrl", imageUrl);
        broadcastIntent.putExtra("articleId", articleId);
        broadcastIntent.putExtra("channelId", channelId);

        sendBroadcast(broadcastIntent);
    }
}

    @Override
    public void onNewToken(@NonNull String token) {
        super.onNewToken(token);
        Log.d("FCM", "New FCM token: " + token);
    }

    private void showNotification(String title, String body, String imageUrl, String channelId,String articleId) {
        int notificationId = new Random().nextInt();

        Log.d("FCM Notification", "imageUrl: " + imageUrl);
        Log.d("notificationId", "notification: " + notificationId);

        Bitmap largeImage = BitmapFactory.decodeResource(getResources(), R.drawable.sample_image);
        try {
            if (imageUrl != null) {
                URL url = new URL(imageUrl);
                largeImage = BitmapFactory.decodeStream(url.openStream());
            }
        } catch (MalformedURLException e) {
            e.printStackTrace();
            Log.e("FCM Notification", "Malformed URL: " + imageUrl);
        } catch (IOException e) {
            e.printStackTrace();
            Log.e("FCM Notification", "Error fetching image from URL: " + imageUrl);
        }

        // Intent to open the app when the notification is clicked
        Intent intent = new Intent(this, MainActivity.class);
        intent.putExtra("route", "SingleArticle");
        intent.putExtra("articleId", articleId);
        intent.addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP);

        PendingIntent pendingIntent = PendingIntent.getActivity(
            this,
            0,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE // Adding FLAG_IMMUTABLE
        );

        NotificationCompat.Builder builder = new NotificationCompat.Builder(this, channelId)
            .setSmallIcon(R.drawable.ic_notification)
            .setContentTitle(title)
            .setContentText(body)
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setAutoCancel(true)
            .setContentIntent(pendingIntent) // Set the PendingIntent
            .setGroup(UUID.randomUUID().toString())
            .setGroupSummary(false) // Prevent summary notification
            .setOnlyAlertOnce(false); // Ensure each anotification triggers an alert

        RemoteViews expandedView = new RemoteViews(getPackageName(), R.layout.notification_expanded);
        expandedView.setImageViewBitmap(R.id.notification_image, largeImage);
        expandedView.setTextViewText(R.id.notification_title, title);

        builder.setCustomBigContentView(expandedView);

        NotificationManagerCompat notificationManager = NotificationManagerCompat.from(this);
        Log.d("Notification", "About to notify with ID: " + notificationId);
        notificationManager.notify(notificationId, builder.build());
    }
// private static final String CHANNEL_ID = "notification_channel";

    private void createNotificationChannel(String channelId) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            CharSequence name = "Notification Channel";
            String description = "Channel for Writing Assistant App Notifications";
            int importance = NotificationManager.IMPORTANCE_HIGH;
            NotificationChannel channel = new NotificationChannel(channelId, name, importance);
            channel.setDescription(description);

            NotificationManager notificationManager = getSystemService(NotificationManager.class);
            notificationManager.createNotificationChannel(channel);
        }
    }
}