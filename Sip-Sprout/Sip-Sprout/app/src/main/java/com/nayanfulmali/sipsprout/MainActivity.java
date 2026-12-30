package com.nayanfulmali.sipsprout;

import android.Manifest;
import android.app.Activity;
import android.content.ContentValues;
import android.content.Intent;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Bundle;
import android.provider.MediaStore;
import android.provider.Settings;
import android.util.Base64;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import android.widget.FrameLayout;
import java.io.OutputStream;

public class MainActivity extends Activity {
    private WebView web;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        web.getSettings().setJavaScriptEnabled(true);
        web.addJavascriptInterface(new Bridge(), "Native");
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(0xFFF4F9FF);
        root.addView(web);
        root.setOnApplyWindowInsetsListener((v, insets) -> {
            Insets i = insets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.ime());
            v.setPadding(i.left, i.top, i.right, i.bottom);
            return WindowInsets.CONSUMED;
        });
        setContentView(root);
        web.loadUrl("file:///android_asset/index.html");
    }

    @Override
    protected void onResume() {
        super.onResume();
        web.evaluateJavascript("window.reload_ && window.reload_()", null);
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("window.back_ ? window.back_() : false", handled -> {
            if (!"true".equals(handled)) finish();
        });
    }

    private class Bridge {
        @JavascriptInterface
        public String load() {
            return Store.load(MainActivity.this);
        }

        @JavascriptInterface
        public void save(String json, boolean reschedule) {
            Store.save(MainActivity.this, json);
            if (reschedule) Alerts.schedule(MainActivity.this);
            Widget.refresh(MainActivity.this);
        }

        @JavascriptInterface
        public void askNotifications() {
            if (android.os.Build.VERSION.SDK_INT >= 33) {
                runOnUiThread(() -> requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 1));
            }
        }

        @JavascriptInterface
        public void checkPhone() {
            runOnUiThread(() -> {
                boolean allowed = getSystemService(android.app.NotificationManager.class).areNotificationsEnabled();
                Intent i = allowed
                        ? new Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS)
                        : new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, getPackageName());
                startActivity(i);
            });
        }

        @JavascriptInterface
        public void share(String base64Png) {
            try {
                ContentValues values = new ContentValues();
                values.put(MediaStore.Images.Media.DISPLAY_NAME, "sip-sprout-week-" + System.currentTimeMillis() + ".png");
                values.put(MediaStore.Images.Media.MIME_TYPE, "image/png");
                Uri uri = getContentResolver().insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, values);
                if (uri == null) return;
                try (OutputStream out = getContentResolver().openOutputStream(uri)) {
                    out.write(Base64.decode(base64Png, Base64.DEFAULT));
                }
                Intent send = new Intent(Intent.ACTION_SEND).setType("image/png")
                        .putExtra(Intent.EXTRA_STREAM, uri).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                runOnUiThread(() -> startActivity(Intent.createChooser(send, "Share")));
            } catch (Exception e) {
                android.util.Log.e("SipSprout", "share failed", e);
            }
        }
    }
}
