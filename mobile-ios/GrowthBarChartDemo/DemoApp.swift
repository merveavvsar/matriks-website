import SwiftUI

@main
struct GrowthDemoApp: App {
    var body: some Scene {
        #if os(macOS)
        // Mac'te iPhone genişliğinde (393pt) bir pencere açılır.
        WindowGroup("Büyüme Demo") { DemoScreen().frame(width: 393, height: 340) }
            .windowResizability(.contentSize)
        #else
        WindowGroup { DemoScreen() }
        #endif
    }
}

/// Grafiği simülatörde / Mac'te denemek için basit bir ekran.
/// Örnek veride Net Kar %512 ile uç değer; sağdaki slider ile küçük değerlere yakınlaşılabilir.
struct DemoScreen: View {
    var body: some View {
        VStack(alignment: .leading, spacing: 16) {
            Text("Büyüme")
                .font(.system(size: 17, weight: .semibold, design: .rounded))
                .foregroundStyle(GrowthChartStyle.secondaryText)
                .padding(.horizontal, 16)

            GrowthBarChart(symbol: "AEFES", sectorName: "Gıda", metrics: GrowthMetric.sampleWithOutlier)

            Spacer()
        }
        .padding(.top, 24)
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
        .background(GrowthChartStyle.background.ignoresSafeArea())
        .preferredColorScheme(.dark)
    }
}
