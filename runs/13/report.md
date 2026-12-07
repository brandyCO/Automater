# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (6)

- **cold cold-start-1**: no recording
- **cold cold-start-2**: no recording
- **cold cold-tab-goals**: CRASH / app closed; no recording
- **cold cold-tab-learn**: CRASH / app closed; no recording
- **cold cold-tab-ranks**: CRASH / app closed; no recording
- **cold cold-tab-me**: CRASH / app closed; no recording

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 1x |  |  |  |  /  | ⚠ no recording |
| cold | cold-start-2 | launch  | 1x |  |  |  |  /  | ⚠ no recording |
| cold | cold-tab-goals | tap  | 1x |  |  |  |  /  | ⚠ CRASH / app closed; no recording |
| cold | cold-tab-learn | tap  | 1x |  |  |  |  /  | ⚠ CRASH / app closed; no recording |
| cold | cold-tab-ranks | tap  | 1x |  |  |  |  /  | ⚠ CRASH / app closed; no recording |
| cold | cold-tab-me | tap  | 1x |  |  |  |  /  | ⚠ CRASH / app closed; no recording |

## crashes.txt

```
cold/cold-tab-goals


cold/cold-tab-learn


cold/cold-tab-ranks


cold/cold-tab-me


cold/cold-tab-read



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
cut 122px: Yusuf Abdullah-Rahman
cut 196px: Three quick choices, and you will see when you can hold it by heart.
```
