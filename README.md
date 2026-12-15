# Multiverse Git & GitHub — Editorial Field Manual

**Author:** Kamal Aidi  
**Contact:** kamalaidi999@gmail.com  

## Folder Architecture (Separated by Language)

```text
Multiverse Git & GitHub/
├── index.html                            # Semantic HTML5 Structure
├── css/
│   └── styles.css                        # Editorial CSS3, 3D Book Physics, Pokey Pointer & Certificate Foil
├── js/
│   ├── data.js                           # 25 Git & GitHub Commands + Six Infinity Stones Diff Dataset
│   ├── audio.js                          # Web Audio API Paper Page-Flip & Wooden Tap Synthesizer
│   └── app.js                            # 3D Grimoire Engine, Auth/Mastery Gate, Certificate PNG & APK Export
├── manifest.webmanifest                  # PWA & Google Play Store TWA Manifest
├── sw.js                                 # Offline-First Service Worker
├── capacitor.config.json                 # Native Android / iOS Capacitor Configuration
├── package.json                          # NPM Scripts for Android AAB Play Store Build
├── android/
│   └── app/
│       ├── build.gradle                  # Target SDK 35 Release Configuration
│       └── src/main/AndroidManifest.xml  # Play Store Application Manifest
├── .github/workflows/deploy.yml          # Automated GitHub Pages Deployment
└── .gitignore                            # Protects .env & Signing Keystores
```

---

## 1. Publish to GitHub & GitHub Pages

```bash
cd "Multiverse Git & GitHub"
git init
git branch -M main
git add .
git commit -m "Initial release: Multiverse Git & GitHub by Kamal Aidi"
gh repo create multiverse-git-github --public --source=. --push
```

Enable **Settings → Pages → Source: GitHub Actions** in your repository to publish the live web app automatically.

---

## 2. Build Signed `.aab` for Google Play Store

1. Install Capacitor dependencies and generate the native Android project:
   ```bash
   npm install
   npm run android:init
   npm run android:sync
   ```
2. Open in Android Studio (`npm run android:open`) or generate your Play Store Android App Bundle:
   ```bash
   npm run playstore:aab
   ```
3. Upload `android/app/build/outputs/bundle/release/app-release.aab` to the **Google Play Console**.
