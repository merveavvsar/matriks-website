#!/bin/sh
# Demo uygulamasını Xcode projesi olmadan iOS Simulator için derler.
set -e
cd "$(dirname "$0")"
APP=build/GrowthDemo.app
rm -rf "$APP" && mkdir -p "$APP"
xcrun --sdk iphonesimulator swiftc \
  -target arm64-apple-ios16.0-simulator \
  -parse-as-library -Onone -g \
  ../GrowthBarChart/Sources/GrowthBarChart/GrowthBarChart.swift DemoApp.swift \
  -o "$APP/GrowthDemo"
cp Info.plist "$APP/Info.plist"
codesign --force --sign - "$APP" >/dev/null
echo "$PWD/$APP"
