"""用 JDK 和 Android SDK 直接构建签名 APK，无需联网下载依赖。"""
import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import xml.etree.ElementTree as ET
import zipfile

android = Path(__file__).resolve().parent
root = android.parent
sdk = Path(os.environ['ANDROID_HOME'])
bt = sdk / 'build-tools/36.0.0'
platform = sdk / 'platforms/android-36/android.jar'
smoke = '--smoke' in sys.argv
manifest = android / ('Smoke.xml' if smoke else 'AndroidManifest.xml')
version = ET.parse(manifest).getroot().attrib['{http://schemas.android.com/apk/res/android}versionName']
output = root / 'dist'
output.mkdir(exist_ok=True)
target = output / 'test-only.apk' if smoke else output / f'LinguaLoop-{version}.apk'
key = Path(sys.argv[1]).resolve()


def run(*args):
    subprocess.run([str(arg) for arg in args], check=True, cwd=root)


run('node', 'tools/build-course.js', '--check')
files = [] if smoke else json.loads(subprocess.check_output(['node', 'tools/android-assets.js'], cwd=root))
with tempfile.TemporaryDirectory() as temp:
    work = Path(temp)
    jar = work / 'classes.jar'
    unsigned = work / 'unsigned.apk'
    aligned = work / 'aligned.apk'
    classes = work / 'classes'
    classes.mkdir()
    run('javac', '-encoding', 'UTF-8', '--release', '8', '-classpath', platform,
        '-d', classes, android / ('Smoke.java' if smoke else 'MainActivity.java'))
    run('jar', 'cf', jar, '-C', classes, '.')
    run(bt / 'd8.bat', '--release', '--min-api', '26', '--lib', platform, '--output', work, jar)
    run(bt / 'aapt2.exe', 'compile', '--dir', android / 'res', '-o', work / 'res.zip')
    run(bt / 'aapt2.exe', 'link', '-I', platform, '--manifest', manifest, '-o', unsigned, work / 'res.zip')
    with zipfile.ZipFile(unsigned, 'a') as apk:
        apk.write(work / 'classes.dex', 'classes.dex')
        for name in files:
            method = zipfile.ZIP_STORED if name.endswith('.mp3') else zipfile.ZIP_DEFLATED
            apk.write(root / name, 'assets/' + name, compress_type=method)
    run(bt / 'zipalign.exe', '-f', '4', unsigned, aligned)
    signed = work / 'release.apk'
    run(bt / 'apksigner.bat', 'sign', '--ks', key, '--ks-key-alias', 'lingualoop',
        '--ks-pass', 'env:LL_SIGN_PASSWORD', '--v4-signing-enabled', 'false', '--out', signed, aligned)
    run(bt / 'apksigner.bat', 'verify', '--verbose', '--print-certs', signed)
    run(bt / 'zipalign.exe', '-c', '4', signed)
    with zipfile.ZipFile(signed) as apk:
        for name in files:
            if apk.read('assets/' + name) != (root / name).read_bytes():
                raise ValueError(name)
    print(f'已核对 {len(files)} 份内置资源')
    content = signed.read_bytes()
    if not smoke and target.exists() and target.read_bytes() != content and os.environ.get('LL_REBUILD') != '1':
        raise FileExistsError('同版本 APK 已存在，请核对版本号或显式设置 LL_REBUILD=1')
    target.write_bytes(content)
    target.with_suffix('.apk.sha256').write_text(hashlib.sha256(content).hexdigest() + '  ' + target.name + '\n', 'ascii')
    print(target)
