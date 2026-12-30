package com.nayanfulmali.sipsprout;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.widget.RemoteViews;
import org.json.JSONObject;

public class Widget extends AppWidgetProvider {
    @Override
    public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
        refresh(c);
    }

    static void refresh(Context c) {
        AppWidgetManager m = AppWidgetManager.getInstance(c);
        JSONObject d = Store.get(c);
        int total = Store.total(d), goal = Store.goal(d);
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget);
        v.setTextViewText(R.id.total, total + " / " + goal + " ml");
        v.setProgressBar(R.id.bar, goal, Math.min(total, goal), false);
        v.setTextViewText(R.id.add, "+ " + d.optInt("amount", 250) + " ml");
        v.setOnClickPendingIntent(R.id.add, Alerts.broadcast(c, "add", 2));
        v.setOnClickPendingIntent(R.id.root, PendingIntent.getActivity(c, 0, new Intent(c, MainActivity.class), PendingIntent.FLAG_IMMUTABLE));
        m.updateAppWidget(new ComponentName(c, Widget.class), v);
    }
}
