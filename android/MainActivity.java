package io.github.klsingdis.lingualoop;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.WindowInsets;
import android.webkit.*;
import android.widget.FrameLayout;
import android.widget.Toast;
import java.io.IOException;
import java.util.Collections;

public final class MainActivity extends Activity {
    private static final String ORIGIN = "https://appassets.androidplatform.net/";
    private static final int PICK = 11;
    private ValueCallback<Uri[]> pending;
    private WebView web;

    // 只映射打包资源。使用稳定来源保存进度，不授予网页文件系统访问能力。
    private WebResourceResponse asset(Uri uri) {
        String name = uri.getPath();
        if (uri.toString().startsWith(ORIGIN) && name != null
                && name.matches("/[a-zA-Z0-9_./-]+") && !name.contains("..")) {
            String mime = name.endsWith(".js") ? "application/javascript"
                    : name.endsWith(".css") ? "text/css"
                    : name.endsWith(".mp3") ? "audio/mpeg" : "text/html";
            try {
                return new WebResourceResponse(mime, mime.equals("audio/mpeg") ? null : "UTF-8",
                        200, "OK", Collections.singletonMap("Cache-Control", "no-store"),
                        getAssets().open(name.substring(1)));
            } catch (IOException missing) {
                // 缺失资源也不回退到网络。
            }
        }
        return new WebResourceResponse("text/plain", "UTF-8", 404, "Not Found", null, null);
    }

    @Override public void onCreate(Bundle saved) {
        super.onCreate(saved);
        FrameLayout frame = new FrameLayout(this);
        web = new WebView(this);
        frame.addView(web);
        setContentView(frame);
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            frame.setOnApplyWindowInsetsListener((v, w) -> {
                Insets safe = w.getInsets(WindowInsets.Type.systemBars()
                        | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(safe.left, safe.top, safe.right, safe.bottom);
                return WindowInsets.CONSUMED;
            });
            frame.requestApplyInsets();
        }
        WebSettings settings = web.getSettings();
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
                return asset(req.getUrl());
            }
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                String url = req.getUrl().toString();
                return !(url.equals(ORIGIN + "index.html") || url.equals(ORIGIN + "samples/compare/index.html"));
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> result,
                                                       FileChooserParams params) {
                if (pending != null) pending.onReceiveValue(null);
                pending = result;
                Intent pick = new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                        .setType("*/*").putExtra(Intent.EXTRA_LOCAL_ONLY, true);
                try {
                    startActivityForResult(pick, PICK);
                } catch (ActivityNotFoundException unavailable) {
                    pending.onReceiveValue(null);
                    pending = null;
                    Toast.makeText(MainActivity.this, "未找到文件选择器", Toast.LENGTH_LONG).show();
                }
                return true;
            }
        });
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(0, this::navigateBack);
        }
        web.loadUrl(ORIGIN + "index.html");
    }

    @Override protected void onActivityResult(int request, int result, Intent data) {
        super.onActivityResult(request, result, data);
        if (request == PICK && pending != null) {
            Uri selected = result == RESULT_OK && data != null ? data.getData() : null;
            pending.onReceiveValue(selected != null && "content".equals(selected.getScheme())
                    ? new Uri[]{selected} : null);
            pending = null;
        }
    }

    private void navigateBack() {
        if (web.canGoBack()) web.goBack();
        else finish();
    }

    @Override public void onBackPressed() { navigateBack(); }
    @Override protected void onPause() { web.onPause(); super.onPause(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); }
    @Override protected void onDestroy() {
        if (pending != null) pending.onReceiveValue(null);
        ((FrameLayout)web.getParent()).removeView(web);
        web.destroy();
        super.onDestroy();
    }
}
