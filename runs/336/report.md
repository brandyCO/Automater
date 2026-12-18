# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (33)

- **momreload mr-learn-before**: slow switch 1733 ms
- **momreload mr-chest-gone-after-reload**: FAIL, after a reload mid-moment: over the bar ?
- **momreload mr-chest-tab-goals-landed**: FAIL, tab tap landed elsewhere; page undefined (bar-probe.txt, shots/probe-mr-chest-tab-goals.jpg)
- **momreload mr-chest-tab-goals**: CRASH / app closed
- **momreload mr-chest-tab-ranks**: slow switch 2100 ms
- **momreload mr-chest-tab-learn-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"","dialogs":[],"nav":"tabbar","at702":["html","html","html","html","html"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me screen-kept"," (bar-probe.txt, shots/probe-mr-chest-tab-learn.jpg)
- **momreload mr-chest-tabs-answer**: FAIL, goals:#/s/1/1 ranks:#/ranks learn:#/ranks
- **momreload mr-streak-at-goals-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-mr-streak-at-goals.jpg)
- **momreload mr-streak-show**: blank 64 frames, first at +0 ms
- **momreload mr-streak-gone-after-reload**: FAIL, after a reload mid-moment: over the bar ["MomentView@z60.0:0-2200","StageView@z61.0:0-2200"]
- **momreload mr-streak-tab-goals-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-mr-streak-tab-goals.jpg)
- **momreload mr-streak-tab-goals**: nothing changed on screen
- **momreload mr-streak-tab-ranks**: nothing changed on screen
- **momreload mr-streak-tab-learn-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-mr-streak-tab-learn.jpg)
- **momreload mr-streak-tab-learn**: nothing changed on screen
- **momreload mr-streak-tabs-answer**: FAIL, goals:#/ranks ranks:#/ranks learn:#/ranks
- **momreload mr-star-at-learn-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-mr-star-at-learn.jpg)
- **momreload mr-star-at-learn**: nothing changed on screen
- **momreload mr-star-show**: slow switch 600 ms
- **momreload mr-star-gone-after-reload**: FAIL, after a reload mid-moment: over the bar ["MomentView@z60.0:0-2200","StageView@z61.0:0-2200"]
- **momreload mr-star-tab-goals**: nothing changed on screen
- **momreload mr-star-tab-ranks**: nothing changed on screen
- **momreload mr-star-tab-learn**: nothing changed on screen
- **momreload mr-star-tabs-answer**: FAIL, goals:#/ranks ranks:#/ranks learn:#/ranks
- **momreload mr-goals**: nothing changed on screen
- momreload mr-chest-normal-continue: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT', 'Alhamdulillah'] on screen
- **momreload mr-chest-normal-ends-in-6s**: FAIL, no Continue/Alhamdulillah 6 s after the taps
- momreload mr-chest-normal-continue-btn: could not find ['Continue'] on screen
- **momreload mr-normal-tab-goals**: blank 316 frames, first at +67 ms
- **momreload mr-normal-tab-ranks**: blank 182 frames, first at -100 ms; nothing changed on screen
- **momreload mr-normal-tab-learn**: blank 204 frames, first at -100 ms; nothing changed on screen
- **momreload mr-normal-moment-closes**: FAIL, after a normal chest: over the bar ["MomentView@z60.0:0-2200","StageView@z61.0:0-2200"]; goals:#/ranks ranks:#/ranks learn:#/ranks
- **momreload mr-learn-after**: blank 328 frames, first at -100 ms; nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| momreload | mr-learn-before | tap  | 6x | 0 | 1733 | 2167 | 3175 / 359 | ⚠ slow switch 1733 ms |
| momreload | mr-chest-at-goals | tap  | 6x | 0 | None | 0 | 1431 / 1 | ok |
| momreload | mr-chest-show | hook moment:chest | 6x | 0 | 367 | 2533 | 1474 /  | ok |
| momreload | mr-chest-gone-after-reload | check | | | | | | ⚠ FAIL: after a reload mid-moment: over the bar ? |
| momreload | mr-chest-tab-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page undefined (bar-probe.txt, shots/probe-mr-chest-tab-goals.jpg) |
| momreload | mr-chest-tab-goals | tap  | 6x | 0 | 167 | 433 |  /  | ⚠ CRASH / app closed |
| momreload | mr-chest-tab-ranks | tap  | 6x | 0 | 2100 | 2500 | 893 / 169 | ⚠ slow switch 2100 ms |
| momreload | mr-chest-tab-learn-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"","dialogs":[],"nav":"tabbar","at702":["html","html","html","html","html"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me screen-kept"," (bar-probe.txt, shots/probe-mr-chest-tab-learn.jpg) |
| momreload | mr-chest-tab-learn | tap  | 6x | 0 | 500 | 5667 | 10002 /  | ok |
| momreload | mr-chest-tabs-answer | check | | | | | | ⚠ FAIL: goals:#/s/1/1 ranks:#/ranks learn:#/ranks |
| momreload | mr-streak-at-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-mr-streak-at-goals.jpg) |
| momreload | mr-streak-at-goals | tap  | 6x | 0 | 0 | 0 | 6058 /  | ok |
| momreload | mr-streak-show | hook moment:streak | 6x | 0 | 0 | 3433 | 7358 / 2817 | ⚠ blank 64 frames, first at +0 ms |
| momreload | mr-streak-gone-after-reload | check | | | | | | ⚠ FAIL: after a reload mid-moment: over the bar ["MomentView@z60.0:0-2200","StageView@z61.0:0-2200"] |
| momreload | mr-streak-tab-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-mr-streak-tab-goals.jpg) |
| momreload | mr-streak-tab-goals | tap  | 6x | None | None | 0 | 8669 /  | ⚠ nothing changed on screen |
| momreload | mr-streak-tab-ranks | tap  | 6x | None | None | 0 | 8507 /  | ⚠ nothing changed on screen |
| momreload | mr-streak-tab-learn-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-mr-streak-tab-learn.jpg) |
| momreload | mr-streak-tab-learn | tap  | 6x | None | None | 0 | 1608 /  | ⚠ nothing changed on screen |
| momreload | mr-streak-tabs-answer | check | | | | | | ⚠ FAIL: goals:#/ranks ranks:#/ranks learn:#/ranks |
| momreload | mr-star-at-learn-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-mr-star-at-learn.jpg) |
| momreload | mr-star-at-learn | tap  | 6x | None | None | 0 | 6461 /  | ⚠ nothing changed on screen |
| momreload | mr-star-show | hook moment:star | 6x | 0 | 600 | 3067 | 10035 /  | ⚠ slow switch 600 ms |
| momreload | mr-star-gone-after-reload | check | | | | | | ⚠ FAIL: after a reload mid-moment: over the bar ["MomentView@z60.0:0-2200","StageView@z61.0:0-2200"] |
| momreload | mr-star-tab-goals | tap  | 6x | None | None | 0 | 8015 /  | ⚠ nothing changed on screen |
| momreload | mr-star-tab-ranks | tap  | 6x | None | None | 0 | 11204 /  | ⚠ nothing changed on screen |
| momreload | mr-star-tab-learn | tap  | 6x | None | None | 0 | 2435 /  | ⚠ nothing changed on screen |
| momreload | mr-star-tabs-answer | check | | | | | | ⚠ FAIL: goals:#/ranks ranks:#/ranks learn:#/ranks |
| momreload | mr-goals | tap  | 6x | None | None | 0 | 10649 /  | ⚠ nothing changed on screen |
| momreload | mr-chest-normal-show | hook moment:chest | 6x | 0 | 0 | 5733 | 11078 /  | ok |
| momreload | mr-chest-normal-taps | tap  | 6x | 0 | None | 5567 | 6460 /  | ok |
| momreload | mr-chest-normal-continue | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT, Alhamdulillah | | | | | | ⚠ |
| momreload | mr-chest-normal-ends-in-6s | check | | | | | | ⚠ FAIL: no Continue/Alhamdulillah 6 s after the taps |
| momreload | mr-chest-normal-continue-btn | not found on screen: Continue | | | | | | ⚠ |
| momreload | mr-normal-tab-goals | tap  | 6x | 0 | 0 | 67 | 8628 /  | ⚠ blank 316 frames, first at +67 ms |
| momreload | mr-normal-tab-ranks | tap  | 6x | None | None | 0 | 1529 /  | ⚠ blank 182 frames, first at -100 ms; nothing changed on screen |
| momreload | mr-normal-tab-learn | tap  | 6x | None | None | 0 | 1640 /  | ⚠ blank 204 frames, first at -100 ms; nothing changed on screen |
| momreload | mr-normal-moment-closes | check | | | | | | ⚠ FAIL: after a normal chest: over the bar ["MomentView@z60.0:0-2200","StageView@z61.0:0-2200"]; goals:#/ranks ranks:#/ranks learn:#/ranks |
| momreload | mr-learn-after | tap  | 6x | None | None | 0 | 2725 /  | ⚠ blank 328 frames, first at -100 ms; nothing changed on screen |

## crashes.txt

```
momreload/mr-chest-tab-goals
12-18 20:51:31.523 10125 10125 F DEBUG   : *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** ***
12-18 20:51:31.523 10125 10125 F DEBUG   : Build fingerprint: 'google/sdk_gphone64_x86_64/emu64x:13/TE1A.240213.009/12342917:userdebug/dev-keys'
12-18 20:51:31.523 10125 10125 F DEBUG   : Revision: '0'
12-18 20:51:31.523 10125 10125 F DEBUG   : ABI: 'x86_64'
12-18 20:51:31.523 10125 10125 F DEBUG   : Timestamp: 2026-12-18 20:51:31.194758408+0000
12-18 20:51:31.523 10125 10125 F DEBUG   : Process uptime: 61s
12-18 20:51:31.523 10125 10125 F DEBUG   : Cmdline: com.brandyco.ayahstudio
12-18 20:51:31.523 10125 10125 F DEBUG   : pid: 9102, tid: 9102, name: dyco.ayahstudio  >>> com.brandyco.ayahstudio <<<
12-18 20:51:31.523 10125 10125 F DEBUG   : uid: 10174
12-18 20:51:31.523 10125 10125 F DEBUG   : signal 11 (SIGSEGV), code 1 (SEGV_MAPERR), fault addr 0x0000000000000000
12-18 20:51:31.523 10125 10125 F DEBUG   : Cause: null pointer dereference
12-18 20:51:31.523 10125 10125 F DEBUG   :     rax 00000000ebad6a89  rbx 0000791d9574f886  rcx 00007ffd56011f50  rdx 0000000000000000
12-18 20:51:31.523 10125 10125 F DEBUG   :     r8  00dbef9c00000000  r9  0000000000000000  r10 0000000000000003  r11 0000791d9e284db6
12-18 20:51:31.523 10125 10125 F DEBUG   :     r12 0000791d95591cfc  r13 00007ffd56011f74  r14 0000791dfed66c80  r15 00007ffd56011f68
12-18 20:51:31.523 10125 10125 F DEBUG   :     rdi 0000791ec0c2a450  rsi 00007920a4a67458
12-18 20:51:31.523 10125 10125 F DEBUG   :     rbp 00007ffd56011e70  rsp 00007ffd56011e10  rip 0000791d9e284dbf
12-18 20:51:31.523 10125 10125 F DEBUG   : backtrace:
12-18 20:51:31.523 10125 10125 F DEBUG   :       #00 pc 0000000003ce6dbf  /data/app/~~Hk2730tpj5iGLI4qKyIDlw==/com.google.android.trichromelibrary_541412337-o9bCcSuI3RoYbcCrg4HLzQ==/TrichromeLibrary.apk!libmonochrome_64.so (offset 0x882000) (Java_J_N_MayS5i9E+9) (BuildId: f1d4dbfe493e11c190bf218ac9032baaa9bd1370)
12-18 20:51:31.523 10125 10125 F DEBUG   :       #01 pc 000000000038390b  /apex/com.android.art/lib64/libart.so (art_quick_generic_jni_trampoline+219) (BuildId: 83888e21c265ad4f1cc612f8fca2b8fa)
12-18 20:51:31.523 10125 10125 F DEBUG   :       #02 pc 000000000036f659  /apex/com.android.art/lib64/libart.so (nterp_helper+2153) (BuildId: 83888e21c265ad4f1cc612f8fca2b8fa)
12-18 20:51:31.523 10125 10125 F DEBUG   :       #03 pc 0000000000180cfc  /data/app/~~sF9HqOY4wHqbz8olbTODhQ==/com.google.android.webview-2ogR0WnZSW9H5vcmRDJGgg==/oat/x86_64/WebViewGoogle.vdex (QO.run+12)
12-18 20:51:31.523 10125 10125 F DEBUG   :       #04 pc 00000000003787c4  /apex/com.android.art/lib64/libart.so (art_quick_invoke_stub+756) (BuildId: 83888e21c265ad4f1cc612f8fca2b8fa)
12-18 20:51:31.523 10125 10125 F DEBUG   :       #05 pc 00000000003fcdd6  /apex/com.android.art/lib64/libart.so (art::ArtMethod::Invoke(art::Thread*, unsigned int*, unsigned int, art::JValue*, char const*)+214) (BuildId: 83888e21c265ad4f1cc612f8fca2b8fa)
12-18 20:51:31.523 10125 10125 F DEBUG   :       #06 pc 00000000008205a3  /apex/com.android.art/lib64/libart.so (art::JValue art::InvokeVirtualOrInterfaceWithVarArgs<art::ArtMethod*>(art::ScopedObjectAccessAlreadyRunnable const&, _jobject*, art::ArtMethod*, __va_list_tag*)+499) (BuildId: 83888e21c265ad4f1cc612f8fca2b8fa)
12-18 20:51:31.523 10125 10125 F DEBUG   :       #07 pc 00000000006bf58e  /apex/com.android.art/lib64/libart.so (art::JNI<true>::CallVoidMethodV(_JNIEnv*, _jobject*, _jmethodID*, __va_list_tag*)+686) (BuildId: 83888e21c265ad4f1cc612f8fca2b8fa)
12-18 20:51:31.523 10125 10125 F DEBUG   :       #08 pc 0000000000621423  /apex/com.android.art/lib64/libart.so (art::(anonymous namespace)::CheckJNI::CallMethodV(char const*, _JNIEnv*, _jobject*, _jclass*, _jmethodID*, __va_list_tag*, art::Primitive::Type, art::InvokeType)+1091) (BuildId: 83888e21c265ad4f1cc612f8fca2b8fa)
12-18 20:51:31.523 10125 10125 F DEBUG   :       #09 pc 000000000060f92e  /apex/com.android.art/lib64/libart.so (art::(anonymous namespace)::CheckJNI::CallVoidMethodV(_JNIEnv*, _jobject*, _jmethodID*, __va_list_tag*) (.llvm.6973224403690363785)+30) (BuildId: 83888e21c265ad4f1cc612f8fca2b8fa)
12-18 20:51:31.523 10125 10125 F DEBUG   :       #10 pc 000000000299114f  /data/app/~~Hk2730tpj5iGLI4qKyIDlw==/com.google.android.trichromelibrary_541412337-o9bCcSuI3RoYbcCrg4HLzQ==/TrichromeLibrary.apk!libmonochrome_64.so (offset 0x882000) (BuildId: f1d4dbfe493e11c190bf218ac9032baaa9bd1370)
12-18 20:51:31.523 10125 10125 F DEBUG   :       #11 pc 00000000031a0c0f  /data/app/~~Hk2730tpj5iGLI4qKyIDlw==/com.google.android.trichromelibrary_541412337-o9bCcSuI3RoYbcCrg4HLzQ==/TrichromeLibrary.apk!libmonochrome_64.so (offset 0x882000) (BuildId: f1d4dbfe493e11c190bf218ac9032baaa9bd1370)
12-18 20:51:31.523 10125 10125 F DEBUG   :       #12 pc 00000000031a0b15  /data/app/~~Hk2730tpj5iGLI4qKyIDlw==/com.google.android.trichromelibrary_541412337-o9bCcSuI3RoYbcCrg4HLzQ==/TrichromeLibrary.apk!libmonochrome_64.so (offset 0x882000) (BuildId: f1d4dbfe493e11c190bf218ac9032baaa9bd1370)
12-18 20:51:31.523 10125 10125 F DEBUG   :       #13 pc 000000000299813c  /data/app/~~Hk2730tpj5iGLI4qKyIDlw==/com.google.android.trichromelibrary_541412337-o9bCcSuI3RoYbcCrg4HLzQ==/TrichromeLibrary.apk!libmonochrome_64.so (offset 0x882000) (BuildId: f1d4dbfe493e11c190bf218ac9032baaa9bd1370)
12-18 20:51:31.523 10125 10125 F DEBUG   :       #14 pc 0000000002994dc3  /data/app/~~Hk2730tpj5iGLI4qKyIDlw==/com.google.android.trichromelibrary_541412337-o9bCcSuI3RoYbcCrg4HLzQ==/TrichromeLibrary.apk!libmonochrome_64.so (offset 0x882000) (BuildId: f1d4dbfe493e11c190bf218ac9032baaa9bd1370)
12-18 20:51:31.523 10125 10125 F DEBUG   :       #15 pc 0000000004f9eb3f  /data/app/~~Hk2730tpj5iGLI4qKyIDlw==/com.google.android.trichromelibrary_541412337-o9bCcSuI3RoYbcCrg4HLzQ==/TrichromeLibrary.apk!libmonochrome_64.so (offset 0x882000) (BuildId: f1d4dbfe493e11c190bf218ac9032baaa9bd1370)
12-18 20:51:31.523 10125 10125 F DEBUG   :       #16 pc 000000000344bcc8  /data/a
```

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
