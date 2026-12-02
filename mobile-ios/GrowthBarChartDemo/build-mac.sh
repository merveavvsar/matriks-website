#!/bin/sh
# Demo uygulamasını Mac için derler ve açar (simülatör gerektirmez).
set -e
cd "$(dirname "$0")"
APP=build/GrowthDemoMac.app
rm -rf "$APP" && mkdir -p "$APP/Contents/MacOS"
xcrun swiftc -target arm64-apple-macos13.0 -parse-as-library -Onone -g \
  ../GrowthBarChart/Sources/GrowthBarChart/GrowthBarChart.swift DemoApp.swift \
  -o "$APP/Contents/MacOS/GrowthDemo"
cat > "$APP/Contents/Info.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>CFBundleIdentifier</key><string>com.matriks.growthchartdemo.mac</string>
  <key>CFBundleName</key><string>Büyüme Demo</string>
  <key>CFBundleExecutable</key><string>GrowthDemo</string>
  <key>CFBundlePackageType</key><string>APPL</string>
  <key>LSMinimumSystemVersion</key><string>13.0</string>
  <key>NSHighResolutionCapable</key><true/>
</dict></plist>
PLIST
codesign --force --sign - "$APP" >/dev/null 2>&1
open "$APP"
