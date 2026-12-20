package io.github.ahmetserdardamili.komaolcer;

import android.Manifest;
import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Bundle;
import android.os.Environment;
import android.os.Message;
import android.provider.MediaStore;
import android.util.Base64;
import android.view.View;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import androidx.webkit.WebViewAssetLoader;

import java.io.OutputStream;
import java.util.Locale;

/**
 * Koma Ölçer'in Android kabuğu: sayfa (index.html) uygulamanın içinde gelir ve
 * https://appassets.androidplatform.net adresinden açılır; böylece mikrofon ve
 * localStorage, sitedekiyle aynı çalışır. İnternet yalnızca yazı tipi ve geri
 * bildirim panosu için gerekir.
 */
public class AnaEkran extends Activity {
    private static final String ADRES = "https://appassets.androidplatform.net/assets/index.html";
    private static final String EV = "appassets.androidplatform.net";
    private static final int MIKROFON = 1, DOSYA = 2;

    private WebView web;
    private WebViewAssetLoader yukleyici;
    private PermissionRequest bekleyenIzin;
    private ValueCallback<Uri[]> dosyaGeri;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        yukleyici = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        web = new WebView(this);
        setContentView(web);
        WebSettings a = web.getSettings();
        a.setJavaScriptEnabled(true);
        a.setDomStorageEnabled(true);
        a.setDatabaseEnabled(true);
        a.setMediaPlaybackRequiresUserGesture(false);
        a.setAllowFileAccess(false);
        a.setAllowContentAccess(true);
        a.setSupportMultipleWindows(true);
        a.setJavaScriptCanOpenWindowsAutomatically(true);
        a.setTextZoom(100);
        web.addJavascriptInterface(new Kopru(), "KomaAndroid");

        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                return yukleyici.shouldInterceptRequest(r.getUrl());
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (EV.equals(u.getHost())) return false;
                disariAc(u);
                return true;
            }
        });

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(PermissionRequest r) {
                runOnUiThread(() -> {
                    boolean ses = false;
                    for (String k : r.getResources()) if (PermissionRequest.RESOURCE_AUDIO_CAPTURE.equals(k)) ses = true;
                    if (!ses) { r.deny(); return; }
                    if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) {
                        r.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
                    } else {
                        bekleyenIzin = r;
                        requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, MIKROFON);
                    }
                });
            }

            @Override
            public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> geri, FileChooserParams p) {
                if (dosyaGeri != null) dosyaGeri.onReceiveValue(null);
                dosyaGeri = geri;
                Intent i = new Intent(Intent.ACTION_GET_CONTENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType("audio/*");
                i.putExtra(Intent.EXTRA_MIME_TYPES, new String[]{"audio/*", "video/mp4", "application/octet-stream"});
                try {
                    startActivityForResult(Intent.createChooser(i, "Ses kaydı seç"), DOSYA);
                } catch (ActivityNotFoundException e) {
                    dosyaGeri = null;
                    geri.onReceiveValue(null);
                    return false;
                }
                return true;
            }

            // window.open / target=_blank: uygulama dışı adresler tarayıcıda açılır
            @Override
            public boolean onCreateWindow(WebView v, boolean diyalog, boolean kullanici, Message m) {
                WebView gecici = new WebView(AnaEkran.this);
                gecici.setWebViewClient(new WebViewClient() {
                    @Override
                    public boolean shouldOverrideUrlLoading(WebView w, WebResourceRequest r) {
                        disariAc(r.getUrl());
                        w.destroy();
                        return true;
                    }
                });
                ((WebView.WebViewTransport) m.obj).setWebView(gecici);
                m.sendToTarget();
                return true;
            }
        });

        if (b != null) web.restoreState(b);
        else web.loadUrl(ADRES);
    }

    private void disariAc(Uri u) {
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, u));
        } catch (ActivityNotFoundException e) {
            Toast.makeText(this, "Bağlantı açılamadı", Toast.LENGTH_SHORT).show();
        }
    }

    @Override
    public void onRequestPermissionsResult(int kod, String[] izinler, int[] sonuc) {
        if (kod != MIKROFON || bekleyenIzin == null) return;
        if (sonuc.length > 0 && sonuc[0] == PackageManager.PERMISSION_GRANTED)
            bekleyenIzin.grant(new String[]{PermissionRequest.RESOURCE_AUDIO_CAPTURE});
        else {
            bekleyenIzin.deny();
            Toast.makeText(this, "Kayıt için mikrofon izni gerekiyor", Toast.LENGTH_LONG).show();
        }
        bekleyenIzin = null;
    }

    @Override
    protected void onActivityResult(int kod, int sonuc, Intent veri) {
        if (kod != DOSYA || dosyaGeri == null) { super.onActivityResult(kod, sonuc, veri); return; }
        Uri[] secilen = null;
        if (sonuc == RESULT_OK && veri != null) {
            if (veri.getClipData() != null && veri.getClipData().getItemCount() > 0)
                secilen = new Uri[]{veri.getClipData().getItemAt(0).getUri()};
            else if (veri.getData() != null) secilen = new Uri[]{veri.getData()};
        }
        dosyaGeri.onReceiveValue(secilen);
        dosyaGeri = null;
    }

    @Override
    public void onBackPressed() {
        if (web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }

    @Override
    protected void onSaveInstanceState(Bundle b) {
        super.onSaveInstanceState(b);
        web.saveState(b);
    }

    @Override
    protected void onPause() {
        super.onPause();
        getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    }

    private static String tur(String ad) {
        String k = ad.toLowerCase(Locale.ROOT);
        if (k.endsWith(".pdf")) return "application/pdf";
        if (k.endsWith(".mp3")) return "audio/mpeg";
        if (k.endsWith(".mxl")) return "application/vnd.recordare.musicxml";
        if (k.endsWith(".musicxml") || k.endsWith(".xml")) return "application/vnd.recordare.musicxml+xml";
        if (k.endsWith(".zip")) return "application/zip";
        if (k.endsWith(".wav")) return "audio/wav";
        return "application/octet-stream";
    }

    /** Sayfanın çağırdığı köprü: KomaAndroid.kaydet(ad, base64) */
    private class Kopru {
        @JavascriptInterface
        public String kaydet(String ad, String b64) {
            try {
                byte[] veri = Base64.decode(b64, Base64.DEFAULT);
                String mime = tur(ad);
                ContentValues d = new ContentValues();
                d.put(MediaStore.Downloads.DISPLAY_NAME, ad);
                d.put(MediaStore.Downloads.MIME_TYPE, mime);
                d.put(MediaStore.Downloads.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/Koma Ölçer");
                d.put(MediaStore.Downloads.IS_PENDING, 1);
                ContentResolver cr = getContentResolver();
                Uri u = cr.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, d);
                if (u == null) return "Dosya oluşturulamadı";
                try (OutputStream o = cr.openOutputStream(u)) {
                    if (o == null) return "Dosya yazılamadı";
                    o.write(veri);
                }
                d.clear();
                d.put(MediaStore.Downloads.IS_PENDING, 0);
                cr.update(u, d, null, null);
                runOnUiThread(() -> {
                    Toast.makeText(AnaEkran.this, "İndirilenler › Koma Ölçer klasörüne kaydedildi: " + ad, Toast.LENGTH_LONG).show();
                    Intent ac = new Intent(Intent.ACTION_VIEW);
                    ac.setDataAndType(u, mime);
                    ac.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                    try { startActivity(Intent.createChooser(ac, ad)); } catch (ActivityNotFoundException ignored) { }
                });
                return "ok";
            } catch (Exception e) {
                return "Kaydedilemedi: " + e.getMessage();
            }
        }

        @JavascriptInterface
        public void ekranAcik(boolean acik) {
            runOnUiThread(() -> {
                if (acik) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            });
        }
    }
}
