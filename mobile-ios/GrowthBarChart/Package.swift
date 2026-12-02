// swift-tools-version:5.9
import PackageDescription

let package = Package(
    name: "GrowthBarChart",
    platforms: [.iOS(.v16), .macOS(.v13)],
    products: [
        .library(name: "GrowthBarChart", targets: ["GrowthBarChart"]),
    ],
    targets: [
        .target(name: "GrowthBarChart"),
    ]
)
