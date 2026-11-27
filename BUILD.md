# Barshoum: how to ship an update
Web: edit files here and push to main. GitHub Pages redeploys itself.
APK: app is a Capacitor wrapper (appId com.barshoum.aqrab, webDir www = these files).
1. Copy these files into www/, run `npx cap sync android`.
2. Raise versionCode and versionName in android/app/build.gradle. Set APP_VC in upd.js to the same number.
3. Build with `./gradlew assembleRelease` using the release keystore (kept in the private repo barshoum-keys; its password is in the owner's vault, never in git).
4. Upload the APK to a new GitHub release named Barshoum.apk so /releases/latest/download/Barshoum.apk stays valid.
5. In the app admin screen, publish the new version number and link.
Always sign with the same keystore, or users must uninstall to update.
