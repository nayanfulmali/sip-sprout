package com.nayanfulmali.sipsprout;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

public class Boot extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent i) {
        Alerts.schedule(c);
        Widget.refresh(c);
    }
}
