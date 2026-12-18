# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (11)

- **fontsig fs-goals**: slow switch 1867 ms
- **fontsig fs-1-goals**: nothing changed on screen
- **fontsig fs-2-goals**: blank 26 frames, first at -100 ms; slow first reaction 767 ms; slow switch 767 ms
- **fontsig fs-3-goals**: blank 3 frames, first at -100 ms
- **fontsig fs-3-ranks**: slow first reaction 600 ms
- **fontsig fs-5-goals**: slow first reaction 1733 ms; slow switch 1733 ms
- **fontsig fs-6-goals**: blank 31 frames, first at +0 ms
- **fontsig fs-10-goals**: blank 65 frames, first at +0 ms
- **fontsig fs-app-survives**: FAIL, bare reload 10: pid 8244 -> none
- **fontsig fs-fonts-untouched**: FAIL, font files changed between before and after (see fontsig.txt)
- **fontsig fs-end**: CRASH / app closed; nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| fontsig | fs-goals | tap  | 6x | 0 | 1867 | 2233 | 502 / 119 | ⚠ slow switch 1867 ms |
| fontsig | fs-lang-1-ar | hook qa:lang-ar | 6x | 0 | 0 | 0 | 14559 /  | ok |
| fontsig | fs-1-goals | tap  | 6x | None | None | 0 | 4303 /  | ⚠ nothing changed on screen |
| fontsig | fs-1-ranks | tap  | 6x | 0 | 0 | 0 | 1522 /  | ok |
| fontsig | fs-1-learn | tap  | 6x | None | None | 0 | 1488 /  | ok |
| fontsig | fs-lang-2-en | hook qa:lang-en | 6x | 0 | None | 0 | 7421 /  | ok |
| fontsig | fs-2-goals | tap  | 6x | 767 | 767 | 767 | 3402 /  | ⚠ blank 26 frames, first at -100 ms; slow first reaction 767 ms; slow switch 767 ms |
| fontsig | fs-2-ranks | tap  | 6x | 0 | 0 | 0 | 1678 /  | ok |
| fontsig | fs-2-learn | tap  | 6x | 0 | 0 | 0 | 1600 /  | ok |
| fontsig | fs-lang-3-ar | hook qa:lang-ar | 6x | 0 | None | 0 | 11988 /  | ok |
| fontsig | fs-3-goals | tap  | 6x | 0 | 0 | 667 | 1858 /  | ⚠ blank 3 frames, first at -100 ms |
| fontsig | fs-3-ranks | tap  | 6x | 600 | None | 0 | 1523 /  | ⚠ slow first reaction 600 ms |
| fontsig | fs-3-learn | tap  | 6x | 0 | 0 | 0 | 1515 /  | ok |
| fontsig | fs-lang-4-en | hook qa:lang-en | 6x | 0 | None | 0 | 8190 /  | ok |
| fontsig | fs-4-goals | tap  | 6x | 0 | 0 | 2467 | 1280 /  | ok |
| fontsig | fs-4-ranks | tap  | 6x | None | None | 0 | 1569 /  | ok |
| fontsig | fs-4-learn | tap  | 6x | 0 | 0 | 0 | 1607 /  | ok |
| fontsig | fs-lang-5-ar | hook qa:lang-ar | 6x | 0 | None | 0 | 12519 /  | ok |
| fontsig | fs-5-goals | tap  | 6x | 1733 | 1733 | 1733 | 2587 /  | ⚠ slow first reaction 1733 ms; slow switch 1733 ms |
| fontsig | fs-5-ranks | tap  | 6x | 0 | 0 | 0 | 1718 /  | ok |
| fontsig | fs-5-learn | tap  | 6x | 0 | 0 | 0 | 1295 /  | ok |
| fontsig | fs-lang-6-en | hook qa:lang-en | 6x | 0 | None | 0 | 8668 /  | ok |
| fontsig | fs-6-goals | tap  | 6x | 0 | 0 | 2833 | 2744 /  | ⚠ blank 31 frames, first at +0 ms |
| fontsig | fs-6-ranks | tap  | 6x | None | None | 0 | 1164 /  | ok |
| fontsig | fs-6-learn | tap  | 6x | 0 | 0 | 0 | 1428 /  | ok |
| fontsig | fs-lang-7-ar | hook qa:lang-ar | 6x | 0 | None | 0 | 9168 /  | ok |
| fontsig | fs-7-goals | tap  | 6x | None | None | 0 | 1383 /  | ok |
| fontsig | fs-7-ranks | tap  | 6x | None | None | 0 | 1295 /  | ok |
| fontsig | fs-7-learn | tap  | 6x | 0 | 0 | 0 | 1152 /  | ok |
| fontsig | fs-lang-8-en | hook qa:lang-en | 6x | 0 | None | 0 | 7954 /  | ok |
| fontsig | fs-8-goals | tap  | 6x | 0 | 0 | 2067 | 2175 /  | ok |
| fontsig | fs-8-ranks | tap  | 6x | 0 | 0 | 0 | 1370 /  | ok |
| fontsig | fs-8-learn | tap  | 6x | None | None | 0 | 1241 /  | ok |
| fontsig | fs-lang-9-ar | hook qa:lang-ar | 6x | 0 | None | 0 | 11197 /  | ok |
| fontsig | fs-9-goals | tap  | 6x | 0 | 0 | 2233 | 2673 /  | ok |
| fontsig | fs-9-ranks | tap  | 6x | None | None | 0 | 737 /  | ok |
| fontsig | fs-9-learn | tap  | 6x | 0 | 0 | 0 | 1512 /  | ok |
| fontsig | fs-lang-10-en | hook qa:lang-en | 6x | 0 | None | 0 | 7672 /  | ok |
| fontsig | fs-10-goals | tap  | 6x | 0 | 0 | 3733 | 4324 /  | ⚠ blank 65 frames, first at +0 ms |
| fontsig | fs-10-ranks | tap  | 6x | 0 | 0 | 0 | 861 /  | ok |
| fontsig | fs-10-learn | tap  | 6x | None | None | 0 | 1521 /  | ok |
| fontsig | fs-goals-2 | tap  | 6x | 0 | 0 | 0 | 1254 /  | ok |
| fontsig | fs-app-survives | check | | | | | | ⚠ FAIL: bare reload 10: pid 8244 -> none |
| fontsig | fs-no-sigbus | check | | | | | | ok: 12-18 19:09:45.337   209   209 I tombstoned: received crash request for pid 8244 | 12-18 19:09:45.670   209   209 E tombstoned: Tombstone written to: tombstone_00 | 12-18 19:09:45.695   506   594 I BootReceiver: Copying /data/tombstones/tombstone_00 to DropBox (SYSTEM_TOMBSTONE) |
| fontsig | fs-fonts-untouched | check | | | | | | ⚠ FAIL: font files changed between before and after (see fontsig.txt) |
| fontsig | fs-end | shot  | 6x | None | None | 0 |  /  | ⚠ CRASH / app closed; nothing changed on screen |

## crashes.txt

```
fontsig/fs-end
--------- beginning of crash
12-18 19:09:45.643 21191 21191 F DEBUG   : *** *** *** *** *** *** *** *** *** *** *** *** *** *** *** ***
12-18 19:09:45.643 21191 21191 F DEBUG   : Build fingerprint: 'google/sdk_gphone64_x86_64/emu64x:13/TE1A.240213.009/12342917:userdebug/dev-keys'
12-18 19:09:45.643 21191 21191 F DEBUG   : Revision: '0'
12-18 19:09:45.643 21191 21191 F DEBUG   : ABI: 'x86_64'
12-18 19:09:45.643 21191 21191 F DEBUG   : Timestamp: 2026-12-18 19:09:45.345288202+0000
12-18 19:09:45.643 21191 21191 F DEBUG   : Process uptime: 714s
12-18 19:09:45.643 21191 21191 F DEBUG   : Cmdline: com.brandyco.ayahstudio
12-18 19:09:45.643 21191 21191 F DEBUG   : pid: 8244, tid: 8244, name: dyco.ayahstudio  >>> com.brandyco.ayahstudio <<<
12-18 19:09:45.643 21191 21191 F DEBUG   : uid: 10174
12-18 19:09:45.643 21191 21191 F DEBUG   : signal 11 (SIGSEGV), code 1 (SEGV_MAPERR), fault addr 0x0000000000000000
12-18 19:09:45.643 21191 21191 F DEBUG   : Cause: null pointer dereference
12-18 19:09:45.643 21191 21191 F DEBUG   :     rax 00000000ebad6a89  rbx 0000000000000000  rcx 00007ffc4f2f1ab0  rdx 0000000000000000
12-18 19:09:45.643 21191 21191 F DEBUG   :     r8  0000000000000000  r9  0000000000000000  r10 00007d0c68f6420c  r11 00007d0c744bddb6
12-18 19:09:45.643 21191 21191 F DEBUG   :     r12 00007d0e445bec88  r13 00007ffc4f2f1ca8  r14 00007ffc4f2f1be8  r15 00007d0f76ad3180
12-18 19:09:45.643 21191 21191 F DEBUG   :     rdi 00007d0d945c4690  rsi 00007d0f76aaf458
12-18 19:09:45.643 21191 21191 F DEBUG   :     rbp 00007ffc4f2f19d0  rsp 00007ffc4f2f1970  rip 00007d0c744bddbf
12-18 19:09:45.643 21191 21191 F DEBUG   : backtrace:
12-18 19:09:45.643 21191 21191 F DEBUG   :       #00 pc 0000000003ce6dbf  /data/app/~~6xJau5Pec4GAgNBq-SHmRQ==/com.google.android.trichromelibrary_541412337-GOZPoZdKxJzmZaRm3xk4sA==/TrichromeLibrary.apk!libmonochrome_64.so (offset 0x882000) (Java_J_N_MayS5i9E+9) (BuildId: f1d4dbfe493e11c190bf218ac9032baaa9bd1370)
12-18 19:09:45.643 21191 21191 F DEBUG   :       #01 pc 000000000038390b  /apex/com.android.art/lib64/libart.so (art_quick_generic_jni_trampoline+219) (BuildId: 83888e21c265ad4f1cc612f8fca2b8fa)
12-18 19:09:45.643 21191 21191 F DEBUG   :       #02 pc 000000000210ce65  /memfd:jit-cache (deleted) (offset 0x2000000) (QO.run+133)
12-18 19:09:45.643 21191 21191 F DEBUG   :       #03 pc 00000000003787c4  /apex/com.android.art/lib64/libart.so (art_quick_invoke_stub+756) (BuildId: 83888e21c265ad4f1cc612f8fca2b8fa)
12-18 19:09:45.643 21191 21191 F DEBUG   :       #04 pc 00000000003fcdd6  /apex/com.android.art/lib64/libart.so (art::ArtMethod::Invoke(art::Thread*, unsigned int*, unsigned int, art::JValue*, char const*)+214) (BuildId: 83888e21c265ad4f1cc612f8fca2b8fa)
12-18 19:09:45.643 21191 21191 F DEBUG   :       #05 pc 00000000008205a3  /apex/com.android.art/lib64/libart.so (art::JValue art::InvokeVirtualOrInterfaceWithVarArgs<art::ArtMethod*>(art::ScopedObjectAccessAlreadyRunnable const&, _jobject*, art::ArtMethod*, __va_list_tag*)+499) (BuildId: 83888e21c265ad4f1cc612f8fca2b8fa)
12-18 19:09:45.643 21191 21191 F DEBUG   :       #06 pc 00000000006bf58e  /apex/com.android.art/lib64/libart.so (art::JNI<true>::CallVoidMethodV(_JNIEnv*, _jobject*, _jmethodID*, __va_list_tag*)+686) (BuildId: 83888e21c265ad4f1cc612f8fca2b8fa)
12-18 19:09:45.643 21191 21191 F DEBUG   :       #07 pc 0000000000621423  /apex/com.android.art/lib64/libart.so (art::(anonymous namespace)::CheckJNI::CallMethodV(char const*, _JNIEnv*, _jobject*, _jclass*, _jmethodID*, __va_list_tag*, art::Primitive::Type, art::InvokeType)+1091) (BuildId: 83888e21c265ad4f1cc612f8fca2b8fa)
12-18 19:09:45.643 21191 21191 F DEBUG   :       #08 pc 000000000060f92e  /apex/com.android.art/lib64/libart.so (art::(anonymous namespace)::CheckJNI::CallVoidMethodV(_JNIEnv*, _jobject*, _jmethodID*, __va_list_tag*) (.llvm.6973224403690363785)+30) (BuildId: 83888e21c265ad4f1cc612f8fca2b8fa)
12-18 19:09:45.643 21191 21191 F DEBUG   :       #09 pc 000000000299114f  /data/app/~~6xJau5Pec4GAgNBq-SHmRQ==/com.google.android.trichromelibrary_541412337-GOZPoZdKxJzmZaRm3xk4sA==/TrichromeLibrary.apk!libmonochrome_64.so (offset 0x882000) (BuildId: f1d4dbfe493e11c190bf218ac9032baaa9bd1370)
12-18 19:09:45.643 21191 21191 F DEBUG   :       #10 pc 00000000031a0c0f  /data/app/~~6xJau5Pec4GAgNBq-SHmRQ==/com.google.android.trichromelibrary_541412337-GOZPoZdKxJzmZaRm3xk4sA==/TrichromeLibrary.apk!libmonochrome_64.so (offset 0x882000) (BuildId: f1d4dbfe493e11c190bf218ac9032baaa9bd1370)
12-18 19:09:45.643 21191 21191 F DEBUG   :       #11 pc 00000000031a0b15  /data/app/~~6xJau5Pec4GAgNBq-SHmRQ==/com.google.android.trichromelibrary_541412337-GOZPoZdKxJzmZaRm3xk4sA==/TrichromeLibrary.apk!libmonochrome_64.so (offset 0x882000) (BuildId: f1d4dbfe493e11c190bf218ac9032baaa9bd1370)
12-18 19:09:45.643 21191 21191 F DEBUG   :       #12 pc 000000000299813c  /data/app/~~6xJau5Pec4GAgNBq-SHmRQ==/com.google.android.trichromelibrary_541412337-GOZPoZdKxJzmZaRm3xk4sA==/TrichromeLibrary.apk!libmonochrome_64.so (offset 0x882000) (BuildId: f1d4dbfe493e11c190bf218ac9032baaa9bd1370)
12-18 19:09:45.643 21191 21191 F DEBUG   :       #13 pc 0000000002994dc3  /data/app/~~6xJau5Pec4GAgNBq-SHmRQ==/com.google.android.trichromelibrary_541412337-GOZPoZdKxJzmZaRm3xk4sA==/TrichromeLibrary.apk!libmonochrome_64.so (offset 0x882000) (BuildId: f1d4dbfe493e11c190bf218ac9032baaa9bd1370)
12-18 19:09:45.643 21191 21191 F DEBUG   :       #14 pc 0000000004f9eb3f  /data/app/~~6xJau5Pec4GAgNBq-SHmRQ==/com.google.android.trichromelibrary_541412337-GOZPoZdKxJzmZaRm3xk4sA==/TrichromeLibrary.apk!libmonochrome_64.so (offset 0x882000) (BuildId: f1d4dbfe493e11c190bf218ac9032baaa9bd1370)
12-18 19:09:45.643 21191 21191 F DEBUG   :       #15 pc 000000000344bcc8  /data/app/~~6xJau5Pec4GAgNBq-SHmRQ==/com.google.android.trichromelibrary_541412337-GOZPoZdKxJzmZaRm3xk4sA==/TrichromeLibrary.apk!libmonochrome_64.so (offset 0x882000) (BuildId: f1d4dbfe493e11c190bf218ac9032baaa9bd1370)
12-18 19:09:45.643 2
```

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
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
