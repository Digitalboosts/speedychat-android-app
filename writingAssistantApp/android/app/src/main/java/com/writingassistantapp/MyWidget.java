package com.writingassistantapp;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import android.widget.RemoteViews;
import android.app.TaskStackBuilder;

/**
 * Implementation of App Widget functionality.
 */
public class MyWidget extends AppWidgetProvider {

    static void updateAppWidget(Context context, AppWidgetManager appWidgetManager, int appWidgetId) {
        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.my_widget);

        // Set up intent for "Resume" layout click
     //   Intent resumeIntent = new Intent(context, MainActivity.class);
     //   resumeIntent.setAction("com.writingassistantapp.ACTION_SEND_TEXT");
     //   resumeIntent.putExtra("text", "Resume"); // Put the text to be sent

        // Set up intent for "Summarizer" layout click
        Intent summarizerIntent = new Intent(context, MainActivity.class);
        summarizerIntent.setAction("com.writingassistantapp.ACTION_SEND_TEXT");
        summarizerIntent.putExtra("text", "Summarizer"); // Put the text to be sent

        // Set up intent for "ScanToText" layout click
        Intent scanToTextIntent = new Intent(context, MainActivity.class);
        scanToTextIntent.setAction("com.writingassistantapp.ACTION_SEND_TEXT");
        scanToTextIntent.putExtra("text", "ScannedToText"); // Put the text to be sent

        // Set up intent for "ppt" layout click
        Intent pptIntent = new Intent(context, MainActivity.class);
        pptIntent.setAction("com.writingassistantapp.ACTION_SEND_TEXT");
        pptIntent.putExtra("text", "PPTGenerator"); // Put the text to be sent

        // Set up intent for "NativePDF" layout click
        Intent nativePdfIntent = new Intent(context, MainActivity.class);
        nativePdfIntent.setAction("com.writingassistantapp.ACTION_SEND_TEXT");
        nativePdfIntent.putExtra("text", "ScannedToNative"); // Put the text to be sent

        // Set up intent for "NativePDF" layout click
        Intent inputBoxIntent = new Intent(context, MainActivity.class);
        inputBoxIntent.setAction("com.writingassistantapp.ACTION_SEND_TEXT");
        inputBoxIntent.putExtra("text", "Chat"); // Put the text to be sent

        // Declare pendingIntent variable
       // PendingIntent resumePendingIntent;
        PendingIntent summarizerPendingIntent;
        PendingIntent scanToTextPendingIntent;
        PendingIntent pptIntentPendingIntent;
        PendingIntent nativePdfPendingIntent;
        PendingIntent inputBoxPendingIntent;


        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            TaskStackBuilder stackBuilder = TaskStackBuilder.create(context);
         //   stackBuilder.addNextIntentWithParentStack(resumeIntent);
        //    resumePendingIntent = stackBuilder.getPendingIntent(0, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

            stackBuilder = TaskStackBuilder.create(context);
            stackBuilder.addNextIntentWithParentStack(summarizerIntent);
            summarizerPendingIntent = stackBuilder.getPendingIntent(1, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

            stackBuilder = TaskStackBuilder.create(context);
            stackBuilder.addNextIntentWithParentStack(scanToTextIntent);
            scanToTextPendingIntent = stackBuilder.getPendingIntent(2, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

            stackBuilder = TaskStackBuilder.create(context);
            stackBuilder.addNextIntentWithParentStack(pptIntent);
            pptIntentPendingIntent = stackBuilder.getPendingIntent(3, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

            stackBuilder = TaskStackBuilder.create(context);
            stackBuilder.addNextIntentWithParentStack(nativePdfIntent);
            nativePdfPendingIntent = stackBuilder.getPendingIntent(4, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

            stackBuilder = TaskStackBuilder.create(context);
            stackBuilder.addNextIntentWithParentStack(inputBoxIntent);
            inputBoxPendingIntent = stackBuilder.getPendingIntent(5, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);

        } else {
           // resumePendingIntent = PendingIntent.getActivity(context, 0, resumeIntent, PendingIntent.FLAG_UPDATE_CURRENT);
            summarizerPendingIntent = PendingIntent.getActivity(context, 1, summarizerIntent, PendingIntent.FLAG_UPDATE_CURRENT);
            scanToTextPendingIntent = PendingIntent.getActivity(context, 2, scanToTextIntent, PendingIntent.FLAG_UPDATE_CURRENT);
            pptIntentPendingIntent = PendingIntent.getActivity(context, 3, pptIntent, PendingIntent.FLAG_UPDATE_CURRENT);
            nativePdfPendingIntent = PendingIntent.getActivity(context, 4, nativePdfIntent, PendingIntent.FLAG_UPDATE_CURRENT);
            inputBoxPendingIntent = PendingIntent.getActivity(context, 5, inputBoxIntent, PendingIntent.FLAG_UPDATE_CURRENT);
        }


        // Set click listener for layouts
     //   views.setOnClickPendingIntent(R.id.resume, resumePendingIntent);
        views.setOnClickPendingIntent(R.id.Summarizer, summarizerPendingIntent);
        views.setOnClickPendingIntent(R.id.scanText, scanToTextPendingIntent);
        views.setOnClickPendingIntent(R.id.ppt, pptIntentPendingIntent);
        views.setOnClickPendingIntent(R.id.nativePdf, nativePdfPendingIntent);
        views.setOnClickPendingIntent(R.id.input_box, inputBoxPendingIntent);


        // Update the widget with the modified RemoteViews
        appWidgetManager.updateAppWidget(appWidgetId, views);
    }

    @Override
    public void onUpdate(Context context, AppWidgetManager appWidgetManager, int[] appWidgetIds) {
        for (int appWidgetId : appWidgetIds) {
            updateAppWidget(context, appWidgetManager, appWidgetId);
        }
    }
    @Override
    public void onEnabled(Context context) {
        // Enter relevant functionality for when the first widget is created
    }

    @Override
    public void onDisabled(Context context) {
        // Enter relevant functionality for when the last widget is disabled
    }
}