# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (4)

- **fontsig fs-1-goals**: nothing changed on screen
- **fontsig fs-lang-2-en**: CRASH / app closed
- **fontsig fs-app-survives**: FAIL, switch 2 to en: pid 8225 -> 10209
- **fontsig fs-end**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| fontsig | fs-goals | tap  | 6x | 0 | 167 | 2433 | 978 / 174 | ok |
| fontsig | fs-lang-1-ar | hook qa:lang-ar | 6x | 0 | 0 | 0 | 12851 /  | ok |
| fontsig | fs-1-goals | tap  | 6x | None | None | 0 | 2386 /  | ⚠ nothing changed on screen |
| fontsig | fs-1-ranks | tap  | 6x | 0 | 0 | 0 | 1605 /  | ok |
| fontsig | fs-1-learn | tap  | 6x | None | None | 0 | 1569 /  | ok |
| fontsig | fs-lang-2-en | hook qa:lang-en | 6x | 0 | 0 | 100 |  /  | ⚠ CRASH / app closed |
| fontsig | fs-app-survives | check | | | | | | ⚠ FAIL: switch 2 to en: pid 8225 -> 10209 |
| fontsig | fs-no-sigbus | check | | | | | | ok: 12-18 18:59:50.856   212   212 I tombstoned: received crash request for pid 8225 | 12-18 18:59:51.225   212   212 E tombstoned: Tombstone written to: tombstone_00 | 12-18 18:59:51.247   508   596 I BootReceiver: Copying /data/tombstones/tombstone_00 to DropBox (SYSTEM_TOMBSTONE) |
| fontsig | fs-fonts-untouched | check | | | | | | ok: cache/ui-*.ttf: same size, inode and mtime after every reload |
| fontsig | fs-end | shot  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |

## crashes.txt

```
fontsig/fs-lang-2-en
12-18 18:59:51.197 10061 10061 F DEBUG   : *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** ***
12-18 18:59:51.197 10061 10061 F DEBUG   : Build fingerprint: 'google/sdk_gphone64_x86_64/emu64x:13/TE1A.240213.009/12342917:userdebug/dev-keys'
12-18 18:59:51.197 10061 10061 F DEBUG   : Revision: '0'
12-18 18:59:51.197 10061 10061 F DEBUG   : ABI: 'x86_64'
12-18 18:59:51.198 10061 10061 F DEBUG   : Timestamp: 2026-12-18 18:59:50.864214827+0000
12-18 18:59:51.198 10061 10061 F DEBUG   : Process uptime: 97s
12-18 18:59:51.198 10061 10061 F DEBUG   : Cmdline: com.brandyco.ayahstudio
12-18 18:59:51.198 10061 10061 F DEBUG   : pid: 8225, tid: 8225, name: dyco.ayahstudio  >>> com.brandyco.ayahstudio <<<
12-18 18:59:51.198 10061 10061 F DEBUG   : uid: 10174
12-18 18:59:51.198 10061 10061 F DEBUG   : signal 11 (SIGSEGV), code 1 (SEGV_MAPERR), fault addr 0x0000000000000000
12-18 18:59:51.198 10061 10061 F DEBUG   : Cause: null pointer dereference
12-18 18:59:51.198 10061 10061 F DEBUG   :     rax 00000000ebad6a89  rbx 000077d28e14f886  rcx 00007ffc44509b40  rdx 0000000000000000
12-18 18:59:51.198 10061 10061 F DEBUG   :     r8  005f1f7c00000000  r9  0000000000000000  r10 0000000000000003  r11 000077d299b2edb6
12-18 18:59:51.198 10061 10061 F DEBUG   :     r12 000077d28df91cfc  r13 00007ffc44509b64  r14 000077d2f8566c80  r15 00007ffc44509b58
12-18 18:59:51.198 10061 10061 F DEBUG   :     rdi 000077d3b940e110  rsi 000077d5963f2458
12-18 18:59:51.198 10061 10061 F DEBUG   :     rbp 00007ffc44509a60  rsp 00007ffc44509a00  rip 000077d299b2edbf
12-18 18:59:51.198 10061 10061 F DEBUG   : backtrace:
12-18 18:59:51.198 10061 10061 F DEBUG   :       #00 pc 0000000003ce6dbf  /data/app/~~W16UTFil6cZXxK_hjjoWDQ==/com.google.android.trichromelibrary_541412337-QK97hIZpTWD8iEdi0CE3BQ==/TrichromeLibrary.apk!libmonochrome_64.so (offset 0x882000) (Java_J_N_MayS5i9E+9) (BuildId: f1d4dbfe493e11c190bf218ac9032baaa9bd1370)
12-18 18:59:51.198 10061 10061 F DEBUG   :       #01 pc 000000000038390b  /apex/com.android.art/lib64/libart.so (art_quick_generic_jni_trampoline+219) (BuildId: 83888e21c265ad4f1cc612f8fca2b8fa)
12-18 18:59:51.198 10061 10061 F DEBUG   :       #02 pc 000000000036f659  /apex/com.android.art/lib64/libart.so (nterp_helper+2153) (BuildId: 83888e21c265ad4f1cc612f8fca2b8fa)
12-18 18:59:51.198 10061 10061 F DEBUG   :       #03 pc 0000000000180cfc  /data/app/~~EucLTS5EShvYlPPJvx1f4Q==/com.google.android.webview-llFqifsylHo6nt0sHeIF6Q==/oat/x86_64/WebViewGoogle.vdex (QO.run+12)
12-18 18:59:51.198 10061 10061 F DEBUG   :       #04 pc 00000000003787c4  /apex/com.android.art/lib64/libart.so (art_quick_invoke_stub+756) (BuildId: 83888e21c265ad4f1cc612f8fca2b8fa)
12-18 18:59:51.198 10061 10061 F DEBUG   :       #05 pc 00000000003fcdd6  /apex/com.android.art/lib64/libart.so (art::ArtMethod::Invoke(art::Thread*, unsigned int*, unsigned int, art::JValue*, char const*)+214) (BuildId: 83888e21c265ad4f1cc612f8fca2b8fa)
12-18 18:59:51.198 10061 10061 F DEBUG   :       #06 pc 00000000008205a3  /apex/com.android.art/lib64/libart.so (art::JValue art::InvokeVirtualOrInterfaceWithVarArgs<art::ArtMethod*>(art::ScopedObjectAccessAlreadyRunnable const&, _jobject*, art::ArtMethod*, __va_list_tag*)+499) (BuildId: 83888e21c265ad4f1cc612f8fca2b8fa)
12-18 18:59:51.198 10061 10061 F DEBUG   :       #07 pc 00000000006bf58e  /apex/com.android.art/lib64/libart.so (art::JNI<true>::CallVoidMethodV(_JNIEnv*, _jobject*, _jmethodID*, __va_list_tag*)+686) (BuildId: 83888e21c265ad4f1cc612f8fca2b8fa)
12-18 18:59:51.198 10061 10061 F DEBUG   :       #08 pc 0000000000621423  /apex/com.android.art/lib64/libart.so (art::(anonymous namespace)::CheckJNI::CallMethodV(char const*, _JNIEnv*, _jobject*, _jclass*, _jmethodID*, __va_list_tag*, art::Primitive::Type, art::InvokeType)+1091) (BuildId: 83888e21c265ad4f1cc612f8fca2b8fa)
12-18 18:59:51.198 10061 10061 F DEBUG   :       #09 pc 000000000060f92e  /apex/com.android.art/lib64/libart.so (art::(anonymous namespace)::CheckJNI::CallVoidMethodV(_JNIEnv*, _jobject*, _jmethodID*, __va_list_tag*) (.llvm.6973224403690363785)+30) (BuildId: 83888e21c265ad4f1cc612f8fca2b8fa)
12-18 18:59:51.198 10061 10061 F DEBUG   :       #10 pc 000000000299114f  /data/app/~~W16UTFil6cZXxK_hjjoWDQ==/com.google.android.trichromelibrary_541412337-QK97hIZpTWD8iEdi0CE3BQ==/TrichromeLibrary.apk!libmonochrome_64.so (offset 0x882000) (BuildId: f1d4dbfe493e11c190bf218ac9032baaa9bd1370)
12-18 18:59:51.198 10061 10061 F DEBUG   :       #11 pc 00000000031a0c0f  /data/app/~~W16UTFil6cZXxK_hjjoWDQ==/com.google.android.trichromelibrary_541412337-QK97hIZpTWD8iEdi0CE3BQ==/TrichromeLibrary.apk!libmonochrome_64.so (offset 0x882000) (BuildId: f1d4dbfe493e11c190bf218ac9032baaa9bd1370)
12-18 18:59:51.198 10061 10061 F DEBUG   :       #12 pc 00000000031a0b15  /data/app/~~W16UTFil6cZXxK_hjjoWDQ==/com.google.android.trichromelibrary_541412337-QK97hIZpTWD8iEdi0CE3BQ==/TrichromeLibrary.apk!libmonochrome_64.so (offset 0x882000) (BuildId: f1d4dbfe493e11c190bf218ac9032baaa9bd1370)
12-18 18:59:51.198 10061 10061 F DEBUG   :       #13 pc 000000000299813c  /data/app/~~W16UTFil6cZXxK_hjjoWDQ==/com.google.android.trichromelibrary_541412337-QK97hIZpTWD8iEdi0CE3BQ==/TrichromeLibrary.apk!libmonochrome_64.so (offset 0x882000) (BuildId: f1d4dbfe493e11c190bf218ac9032baaa9bd1370)
12-18 18:59:51.198 10061 10061 F DEBUG   :       #14 pc 0000000002994dc3  /data/app/~~W16UTFil6cZXxK_hjjoWDQ==/com.google.android.trichromelibrary_541412337-QK97hIZpTWD8iEdi0CE3BQ==/TrichromeLibrary.apk!libmonochrome_64.so (offset 0x882000) (BuildId: f1d4dbfe493e11c190bf218ac9032baaa9bd1370)
12-18 18:59:51.198 10061 10061 F DEBUG   :       #15 pc 0000000004f9eb3f  /data/app/~~W16UTFil6cZXxK_hjjoWDQ==/com.google.android.trichromelibrary_541412337-QK97hIZpTWD8iEdi0CE3BQ==/TrichromeLibrary.apk!libmonochrome_64.so (offset 0x882000) (BuildId: f1d4dbfe493e11c190bf218ac9032baaa9bd1370)
12-18 18:59:51.198 10061 10061 F DEBUG   :       #16 pc 000000000344bcc8  /data/app/~~W16
```

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: 25 نقطة لتتجاوز Yusuf Abdullah-Rahman · نحو 3 صفحات
cut 110px: Yusuf Abdullah-Rahman
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
