package io.github.klsingdis.lingualoop.test;

import android.app.*;
import android.content.Intent;
import android.os.Bundle;
import android.view.ViewGroup;
import android.webkit.WebView;
import java.util.concurrent.ArrayBlockingQueue;
import java.util.concurrent.TimeUnit;

// 独立测试包在模拟器里运行，不修改真实学习记录。
public class Smoke extends Instrumentation {
    private WebView web;

    @Override public void onCreate(Bundle options) { start(); }

    private void await(String js) throws Exception {
        for (int i = 0; i < 80; i++) {
            ArrayBlockingQueue<String> queue = new ArrayBlockingQueue<>(1);
            runOnMainSync(() -> web.evaluateJavascript(js, queue::offer));
            if ("true".equals(queue.poll(3, TimeUnit.SECONDS))) return;
            Thread.sleep(200);
        }
        throw new Exception(js);
    }

    @Override public void onStart() {
        Bundle result = new Bundle();
        try {
            Intent intent = getTargetContext().getPackageManager()
                    .getLaunchIntentForPackage(getTargetContext().getPackageName());
            Activity app = startActivitySync(intent);
            runOnMainSync(() -> {
                ViewGroup content = app.findViewById(android.R.id.content);
                web = (WebView)((ViewGroup)content.getChildAt(0)).getChildAt(0);
            });
            await("typeof LESSONS !== 'undefined' && LESSONS.length >= 175 && !!document.querySelector('#prompt').textContent");
            await("(()=>{localStorage.setItem('ll-smoke','1'); window.audioDone=0;"
                    + "voice.play('en-GB',['/iː/','sheep'],()=>voice.play('ja-JP','が',()=>window.audioDone=1));return true})()");
            await("window.audioDone === 1");
            runOnMainSync(() -> web.reload());
            await("window.audioDone === undefined && typeof LESSONS !== 'undefined' && localStorage.getItem('ll-smoke') === '1'");
            await("(localStorage.removeItem('ll-smoke'),true)");
            result.putString("status", "PASS courses, English, Japanese, storage");
            finish(Activity.RESULT_OK, result);
        } catch (Exception error) {
            result.putString("error", error.toString());
            finish(Activity.RESULT_CANCELED, result);
        }
    }
}
