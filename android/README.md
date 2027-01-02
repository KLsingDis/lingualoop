# 打出来 · Android

[下载正式版 APK](https://github.com/KLsingDis/lingualoop/releases/latest) 。支持 Android 8.0 及以上，建议先更新系统 WebView。无需登录，首次打开即可离线学习。安装更新请保留原应用并覆盖安装。浏览器与应用各自保存进度，卸载应用或清除其数据会清空应用内进度。

## 素材如何内置

- 网页和 Android 共用一份代码。tools/android-assets.js 列出首页、样式、逻辑、生成后的课程和音频索引，以及 data/audio、data/sounds 和 samples/compare 中的 MP3 和试听页。新增页面依赖时一并维护清单。
- 构建时保持相对路径写入 APK 的 assets 目录。文本压缩，已压缩的 MP3 直接存放。签名后逐文件与源文件比对。1.0.0 共 1,219 份资源，含 1,194 条主库音频和 12 条试听音频。模型、编课源文件、签名材料和学习记录不进入 assets。
- WebView 在应用内拦截固定 HTTPS 来源，直接读取 assets。没有联网权限，不启动 HTTP 服务。课程变更随 APK 更新，保持包名、签名和本地来源不变。文件选择器只读取用户选择的题库。导入词条没有预录音频时，朗读取决于设备 WebView 和系统语音支持。
- 英语音标由 eSpeak NG 合成，例词使用 Kokoro。日语语音署名 VOICEVOX:四国めたん、VOICEVOX:雨晴はう。对照试听含 Kokoro jf_tebukuro 和 jf_gongitsune。

## 本机发版

使用 Windows、PowerShell 7、JDK 21、Python 3、Node.js 24、Android SDK Platform 36 和 Build Tools 36.0.0。将 ANDROID_HOME 指向 SDK。改课后先运行 node tools/build-course.js。每次发版递增 AndroidManifest.xml 中的 versionCode 和 versionName。

```powershell
node tools/build-course.js --check
node --test --test-isolation=none
./android/release.ps1
```

正式包和 SHA-256 文件输出到 dist。安装 FFmpeg 后测试还会解码检查音标。正式密钥在当前用户的 %LOCALAPPDATA%\LinguaLoop\signing，口令由 Windows DPAPI 保护。请单独安全备份 release.p12 和对应口令，复制 password.dpapi 到其他电脑无法直接解密。仅创建独立发行版时使用 -CreateKey。原项目更新必须恢复原签名，签名证书 SHA-256 为 8d5da7f7abe0c40111344198b57591df9aac5774279c33c0fd898fa532bae961。

## 模拟器验证

使用隔离的测试模拟器，在项目根目录执行以下命令。测试包只在测试设备安装，不发布。

```powershell
./android/release.ps1 -Smoke
adb install -r dist/LinguaLoop-1.0.0.apk
adb install -t -r dist/test-only.apk
adb shell am instrument -w io.github.klsingdis.lingualoop.test/.Smoke
```

通过时输出 PASS。测试检查课程渲染、英语音标加例词、日语假名播放结束事件和重载后的本地存储。仍须另测实机音质、输入法、题库导入和手写。
