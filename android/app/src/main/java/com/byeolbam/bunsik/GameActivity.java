package com.byeolbam.bunsik;

import android.app.Activity;
import android.content.Context;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.os.VibratorManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import androidx.annotation.NonNull;

import com.google.android.gms.ads.AdRequest;
import com.google.android.gms.ads.FullScreenContentCallback;
import com.google.android.gms.ads.AdError;
import com.google.android.gms.ads.LoadAdError;
import com.google.android.gms.ads.MobileAds;
import com.google.android.gms.ads.rewarded.RewardedAd;
import com.google.android.gms.ads.rewarded.RewardedAdLoadCallback;

public class GameActivity extends Activity {
    private WebView game;
    private boolean adRequestInFlight;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        FrameLayout frame = new FrameLayout(this);
        frame.setBackgroundColor(Color.rgb(33, 31, 48));
        frame.setFitsSystemWindows(true);
        game = new WebView(this);
        game.setBackgroundColor(Color.rgb(33, 31, 48));
        game.getSettings().setJavaScriptEnabled(true);
        game.getSettings().setDomStorageEnabled(true);
        game.getSettings().setAllowContentAccess(false);
        game.getSettings().setAllowFileAccess(false);
        game.addJavascriptInterface(new Object() {
            @JavascriptInterface
            public void showRewardedAd(int ticket) {
                runOnUiThread(() -> GameActivity.this.showRewardedAd(ticket));
            }
        }, "AndroidAds");
        game.addJavascriptInterface(new Object() {
            @JavascriptInterface
            public void vibrate(String kind) {
                runOnUiThread(() -> GameActivity.this.triggerHaptic(kind));
            }
        }, "AndroidHaptics");
        game.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return true;
            }
        });
        frame.addView(game);
        setContentView(frame);
        game.loadUrl("file:///android_asset/index.html");
        new Thread(() -> MobileAds.initialize(this, status -> {})).start();
    }

    @SuppressWarnings("deprecation")
    private Vibrator getVibrator() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            VibratorManager vm = (VibratorManager) getSystemService(Context.VIBRATOR_MANAGER_SERVICE);
            return vm != null ? vm.getDefaultVibrator() : null;
        }
        return (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
    }

    private void triggerHaptic(String kind) {
        try {
            Vibrator vibrator = getVibrator();
            if (vibrator == null || !vibrator.hasVibrator()) return;
            String key = kind != null ? kind : "tap";
            VibrationEffect effect;
            switch (key) {
                case "timing-hit":
                    effect = VibrationEffect.createWaveform(new long[]{0, 18, 28, 28}, new int[]{0, 130, 0, 210}, -1);
                    break;
                case "serve":
                    effect = VibrationEffect.createOneShot(26, 135);
                    break;
                case "fever":
                case "celebrate":
                case "rank-up":
                    effect = VibrationEffect.createWaveform(new long[]{0, 22, 32, 30, 32, 48}, new int[]{0, 140, 0, 180, 0, 230}, -1);
                    break;
                case "burnt":
                case "error":
                    effect = VibrationEffect.createWaveform(new long[]{0, 48, 36, 56}, new int[]{0, 180, 0, 140}, -1);
                    break;
                case "event":
                    effect = VibrationEffect.createWaveform(new long[]{0, 26, 44, 42}, new int[]{0, 150, 0, 200}, -1);
                    break;
                case "upgrade":
                    effect = VibrationEffect.createWaveform(new long[]{0, 16, 26, 26}, new int[]{0, 110, 0, 170}, -1);
                    break;
                default:
                    effect = VibrationEffect.createOneShot(14, 75);
                    break;
            }
            vibrator.vibrate(effect);
        } catch (Throwable ignored) {}
    }

    private void reportAdResult(int ticket, boolean rewarded, String reason) {
        game.evaluateJavascript("window.onRewardedAdResult(" + ticket + "," + rewarded + ",'" + reason + "')", null);
    }

    private void showRewardedAd(int ticket) {
        if (adRequestInFlight) {
            reportAdResult(ticket, false, "unavailable");
            return;
        }
        adRequestInFlight = true;
        RewardedAd.load(this, getString(R.string.rewarded_ad_unit_id), new AdRequest.Builder().build(),
            new RewardedAdLoadCallback() {
                @Override
                public void onAdLoaded(@NonNull RewardedAd ad) {
                    final boolean[] earned = { false };
                    ad.setFullScreenContentCallback(new FullScreenContentCallback() {
                        @Override
                        public void onAdDismissedFullScreenContent() {
                            adRequestInFlight = false;
                            reportAdResult(ticket, earned[0], earned[0] ? "rewarded" : "dismissed");
                        }

                        @Override
                        public void onAdFailedToShowFullScreenContent(@NonNull AdError error) {
                            adRequestInFlight = false;
                            reportAdResult(ticket, false, "unavailable");
                        }
                    });
                    ad.show(GameActivity.this, reward -> earned[0] = true);
                }

                @Override
                public void onAdFailedToLoad(@NonNull LoadAdError error) {
                    adRequestInFlight = false;
                    reportAdResult(ticket, false, "unavailable");
                }
            });
    }

    @Override
    protected void onPause() {
        game.onPause();
        super.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        game.onResume();
    }

    @Override
    public void onBackPressed() {
        game.evaluateJavascript(
            "(function(){var d=document.querySelector('dialog[open]');" +
            "if(d){var e=new Event('cancel',{cancelable:true});if(d.dispatchEvent(e))d.close();return true;}var b=document.querySelector('button[data-page=play]');" +
            "if(b&&!b.hasAttribute('aria-current')){b.click();return true;}return false;})()",
            handled -> { if (!"true".equals(handled)) finish(); });
    }
}
