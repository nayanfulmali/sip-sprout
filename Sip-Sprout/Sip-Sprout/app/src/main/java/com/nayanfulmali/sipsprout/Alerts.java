package com.nayanfulmali.sipsprout;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import org.json.JSONObject;
import java.util.Calendar;

public class Alerts extends BroadcastReceiver {
    private static final String REMIND = "remind", ADD = "add", LATER = "later";
    private static final int ID = 1;

    @Override
    public void onReceive(Context c, Intent i) {
        String action = i.getAction();
        NotificationManager nm = c.getSystemService(NotificationManager.class);
        if (ADD.equals(action)) {
            Store.add(c, Store.get(c).optInt("amount", 250));
            nm.cancel(ID);
            Widget.refresh(c);
            schedule(c);
        } else if (LATER.equals(action)) {
            nm.cancel(ID);
            setAlarm(c, System.currentTimeMillis() + 15 * 60000L);
        } else if (REMIND.equals(action)) {
            JSONObject d = Store.get(c);
            boolean done = d.optBoolean("stopAtGoal", true) && Store.total(d) >= Store.goal(d);
            if (d.optBoolean("on", true) && isAwake(d, Calendar.getInstance()) && !done) show(c, d, nm);
            Widget.refresh(c);
            schedule(c);
        }
    }

    private static void show(Context c, JSONObject d, NotificationManager nm) {
        nm.createNotificationChannel(new NotificationChannel("water", "Water reminders", NotificationManager.IMPORTANCE_DEFAULT));
        PendingIntent open = PendingIntent.getActivity(c, 0, new Intent(c, MainActivity.class), PendingIntent.FLAG_IMMUTABLE);
        Notification n = new Notification.Builder(c, "water")
                .setSmallIcon(R.drawable.drop)
                .setContentTitle(d.optString("nTitle", "Time for a sip!"))
                .setContentText(d.optString("nText", "Your plant is a little thirsty."))
                .setContentIntent(open)
                .setAutoCancel(true)
                .addAction(new Notification.Action.Builder(null, "+ " + d.optInt("amount", 250) + " ml", broadcast(c, ADD, 2)).build())
                .addAction(new Notification.Action.Builder(null, d.optString("nLater", "Later"), broadcast(c, LATER, 3)).build())
                .build();
        nm.notify(ID, n);
    }

    static PendingIntent broadcast(Context c, String action, int code) {
        return PendingIntent.getBroadcast(c, code, new Intent(c, Alerts.class).setAction(action),
                PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    private static boolean isAwake(JSONObject d, Calendar now) {
        int m = now.get(Calendar.HOUR_OF_DAY) * 60 + now.get(Calendar.MINUTE);
        int wake = d.optInt("wake", 420), sleep = d.optInt("sleep", 1380);
        return wake <= sleep ? m >= wake && m <= sleep : m >= wake || m <= sleep;
    }

    /** With smart reminders the wait restarts from the last drink, otherwise the planned time is kept. */
    static void schedule(Context c) {
        JSONObject d = Store.get(c);
        AlarmManager am = c.getSystemService(AlarmManager.class);
        if (!d.optBoolean("setup") || !d.optBoolean("on", true)) {
            am.cancel(broadcast(c, REMIND, 1));
            return;
        }
        long now = System.currentTimeMillis();
        long planned = c.getSharedPreferences("app", 0).getLong("next", 0);
        boolean keep = !d.optBoolean("smart", true) && planned > now;
        setAlarm(c, keep ? planned : now + d.optInt("every", 90) * 60000L);
    }

    private static void setAlarm(Context c, long at) {
        c.getSharedPreferences("app", 0).edit().putLong("next", at).apply();
        c.getSystemService(AlarmManager.class).setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, broadcast(c, REMIND, 1));
    }
}
