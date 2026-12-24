# Release signing setup

Haze installers and interface previews require Ed25519 signatures. The matching public key is in `core/release-public.pem` and is included in the app. The private key is outside the project at `%USERPROFILE%\.haze-release-keys\release-ed25519.dpapi`, protected by Windows DPAPI for the current Windows account.

Do not commit, upload, or send the private key file. Back it up only to an encrypted, access controlled location. Losing it means creating a new key and shipping an app update with the replacement public key. A release built on another machine needs a securely provisioned copy of this signing key.

After preparing a release folder, sign its update manifest with:

```powershell
node tools/sign-manifest.js C:\path\to\version-beta.json installer
```

The installer must be in that manifest's folder and its URL must point to the matching Haze installer asset in the Haze GitHub release. The tool adds its byte size and SHA-256 before signing.

Build and sign an interface preview with:

```powershell
node tools/build-preview.js 27.1-preview.1
```

The preview manifest signs the file names, sizes and hashes. Haze verifies the signature and file hashes before install and every time it loads the preview.
