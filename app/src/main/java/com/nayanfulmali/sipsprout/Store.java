package com.nayanfulmali.sipsprout;

import android.content.Context;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;

/** All app data lives in one JSON string, shared by the screen, widget and reminders. */
final class Store {
    static synchronized String load(Context c) {
        return c.getSharedPreferences("app", 0).getString("data", "{}");
    }

    static synchronized void save(Context c, String json) {
        c.getSharedPreferences("app", 0).edit().putString("data", json).commit();
    }

    static JSONObject get(Context c) {
        try { return new JSONObject(load(c)); } catch (JSONException e) { return new JSONObject(); }
    }

    static String today() {
        return new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date());
    }

    static int goal(JSONObject d) {
        int goal = d.optInt("goal", 2000);
        return today().equals(d.optString("hotDate")) ? goal + 300 : goal;
    }

    static int total(JSONObject d) {
        JSONArray log = d.optJSONArray("log");
        if (log == null) return 0;
        SimpleDateFormat f = new SimpleDateFormat("yyyy-MM-dd", Locale.US);
        String today = today();
        int sum = 0;
        for (int i = 0; i < log.length(); i++) {
            JSONObject e = log.optJSONObject(i);
            if (e != null && today.equals(f.format(new Date(e.optLong("t"))))) sum += e.optInt("ml");
        }
        return sum;
    }

    static synchronized void add(Context c, int ml) {
        JSONObject d = get(c);
        try {
            JSONArray log = d.optJSONArray("log");
            if (log == null) { log = new JSONArray(); d.put("log", log); }
            log.put(new JSONObject().put("t", System.currentTimeMillis()).put("type", "water").put("ml", ml));
            JSONObject goals = d.optJSONObject("goals");
            if (goals == null) { goals = new JSONObject(); d.put("goals", goals); }
            goals.put(today(), goal(d));
            save(c, d.toString());
        } catch (JSONException ignored) { }
    }
}
