package com.callofcraft;

import android.app.Activity;
import android.os.Bundle;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.content.Context;
import android.net.wifi.WifiManager;
import java.net.Inet4Address;
import java.net.NetworkInterface;
import java.util.Enumeration;

public final class MainActivity extends Activity {
    private WebView webView;
    private LanRelayServer relay;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().getDecorView().setSystemUiVisibility(5894 | 1024 | 512 | 4096);
        webView = new WebView(this);
        webView.getSettings().setJavaScriptEnabled(true);
        webView.getSettings().setDomStorageEnabled(true);
        webView.getSettings().setAllowFileAccessFromFileURLs(true);
        webView.getSettings().setMediaPlaybackRequiresUserGesture(false);
        webView.setWebChromeClient(new WebChromeClient());
        webView.setWebViewClient(new WebViewClient());
        webView.addJavascriptInterface(new LanBridge(), "AndroidLan");
        setContentView(webView);
        webView.loadUrl("file:///android_asset/game/index.html");
    }

    private final class LanBridge {
        @JavascriptInterface public synchronized String startHost() {
            try {
                if (relay == null) {
                    relay = new LanRelayServer(8765);
                    relay.start();
                    Thread.sleep(350);
                }
                return localIpv4() + ":8765";
            } catch (Exception e) {
                return "ERROR:" + e.getMessage();
            }
        }

        @JavascriptInterface public synchronized void stopHost() {
            try {
                if (relay != null) { relay.stop(500); relay = null; }
            } catch (Exception ignored) { }
        }

        @JavascriptInterface public String appVersion() { return "0.1.0"; }
    }

    private String localIpv4() {
        try {
            Enumeration<NetworkInterface> nets = NetworkInterface.getNetworkInterfaces();
            String fallback = null;
            while (nets.hasMoreElements()) {
                NetworkInterface net = nets.nextElement();
                String name = net.getName().toLowerCase();
                boolean wifi = name.startsWith("wlan") || name.startsWith("ap") || name.contains("wifi");
                Enumeration<java.net.InetAddress> addresses = net.getInetAddresses();
                while (addresses.hasMoreElements()) {
                    java.net.InetAddress address = addresses.nextElement();
                    if (address.isLoopbackAddress() || !(address instanceof Inet4Address)) continue;
                    String ip = address.getHostAddress();
                    if (ip.startsWith("169.254.")) continue;
                    if (wifi) return ip;
                    if (fallback == null && (ip.startsWith("192.168.") || ip.startsWith("10.") || ip.startsWith("172."))) fallback = ip;
                }
            }
            if (fallback != null) return fallback;
        } catch (Exception ignored) { }
        return "192.168.43.1";
    }

    @Override public void onBackPressed() {
        if (webView != null && webView.canGoBack()) webView.goBack();
        else super.onBackPressed();
    }

    @Override protected void onDestroy() {
        if (relay != null) {
            try { relay.stop(300); } catch (Exception ignored) { }
            relay = null;
        }
        if (webView != null) webView.destroy();
        super.onDestroy();
    }
}
