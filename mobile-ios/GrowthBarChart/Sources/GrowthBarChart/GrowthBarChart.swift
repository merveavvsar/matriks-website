//
//  GrowthBarChart.swift
//  Temel Analiz › Büyüme
//
//  Figma: Temel Analiz / Büyüme (node 8495:113705)
//  Şirketin kalem bazlı büyümesini (bar) sektör ortalamasıyla (turuncu kapsül) karşılaştırır.
//
//  - Bir kolona dokununca tooltip açılır, aynı kolona tekrar dokununca kapanır.
//  - Sağdaki dikey aralık slider'ı görünen y aralığını daraltıp genişletir. Uç değerler
//    (ör. %5 ve %500) olduğunda kullanıcı küçük değerlere yakınlaşabilir. Slider
//    logaritmik ölçeklidir: sıfıra yakın aralıklarda hassas, uçlarda hızlı ilerler.
//    Bırakınca aralık en yakın yuvarlak tick değerlerine oturur.
//
//  iOS 16+, harici bağımlılık yok.
//

import SwiftUI
#if canImport(UIKit)
import UIKit
#endif

// MARK: - Model

public struct GrowthMetric: Identifiable, Equatable, Sendable {
    public var id: String { title }
    /// X ekseni etiketi, ör. "Faaliyet Karı".
    public let title: String
    /// Şirketin büyümesi, yüzde olarak (43.67 → %43,67).
    public let value: Double
    /// Sektör ortalaması, yüzde olarak.
    public let sectorAverage: Double

    public init(title: String, value: Double, sectorAverage: Double) {
        self.title = title
        self.value = value
        self.sectorAverage = sectorAverage
    }
}

// MARK: - Chart

public struct GrowthBarChart: View {
    let symbol: String
    let sectorName: String
    let metrics: [GrowthMetric]
    let sectorAverageLabel: String
    private let fixedDomain: ClosedRange<Double>?

    /// Kullanıcının slider ile seçtiği aralık. nil → tüm veri aralığı.
    @State private var window: ClosedRange<Double>?
    @State private var selection: Int?
    @State private var progress: CGFloat
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    /// - Parameters:
    ///   - domain: Slider'ın uçları. Verilmezse verinin tamamını (ve 0'ı) kapsayan yuvarlak aralık.
    ///   - initialWindow: Açılışta görünen aralık. Verilmezse tüm `domain`.
    public init(
        symbol: String,
        sectorName: String,
        metrics: [GrowthMetric],
        domain: ClosedRange<Double>? = nil,
        initialWindow: ClosedRange<Double>? = nil,
        sectorAverageLabel: String = "Sektör Ort.",
        initialSelection: Int? = nil,
        animatesOnAppear: Bool = true
    ) {
        self.symbol = symbol
        self.sectorName = sectorName
        self.metrics = metrics
        self.fixedDomain = domain
        self.sectorAverageLabel = sectorAverageLabel
        _window = State(initialValue: initialWindow)
        _selection = State(initialValue: initialSelection)
        _progress = State(initialValue: animatesOnAppear ? 0 : 1)
    }

    private typealias Style = GrowthChartStyle

    private var domain: ClosedRange<Double> {
        fixedDomain ?? GrowthAxis.domain(for: metrics)
    }

    /// Ekranda görünen y aralığı (her zaman `domain` içinde).
    private var visible: ClosedRange<Double> {
        guard let window else { return domain }
        let lower = max(window.lowerBound, domain.lowerBound)
        let upper = min(window.upperBound, domain.upperBound)
        return lower < upper ? lower...upper : domain
    }

    private var axis: GrowthAxis.Ticks { GrowthAxis.ticks(in: visible) }

    private var mapper: ValueMapper { ValueMapper(range: visible) }

    private var overflowsTop: Bool {
        metrics.contains { max($0.value, $0.sectorAverage) > visible.upperBound }
    }

    private var selectedIndex: Int? {
        guard let selection, metrics.indices.contains(selection) else { return nil }
        return selection
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            legend
                .padding(.horizontal, 16)
                .padding(.bottom, 20)

            HStack(alignment: .top, spacing: 8) {
                yAxis
                VStack(spacing: 8) {
                    plot
                    xAxis
                }
                VerticalRangeSlider(
                    range: Binding(get: { visible }, set: { window = $0 }),
                    scale: SliderScale(domain: domain),
                    format: { TurkishPercent.string($0, fractionDigits: 0) },
                    onEditingEnded: snapWindow
                )
            }
            .padding(.horizontal, 16)
        }
        .background(Style.background)
        // Grafik dışındaki bir yere dokunmak seçimi kaldırır.
        .contentShape(Rectangle())
        .onTapGesture { select(nil) }
        .onAppear(perform: animateIn)
        .animation(.spring(response: 0.45, dampingFraction: 0.85), value: metrics)
    }

    // MARK: Legend

    private var legend: some View {
        HStack(spacing: 10) {
            LegendItem(color: Style.primary, label: symbol)
            LegendItem(color: Style.warning, label: sectorName)
        }
        .accessibilityElement(children: .combine)
    }

    // MARK: Axes

    private var yAxis: some View {
        let axis = self.axis
        return ZStack(alignment: .topLeading) {
            // Sürükleme sırasında eksen genişliği zıplamasın diye en geniş olası etiketin yerini ayır.
            ForEach([domain.lowerBound, domain.upperBound], id: \.self) { bound in
                axisText("+" + TurkishPercent.string(bound, fractionDigits: 0)).hidden()
            }
            ForEach(axis.values, id: \.self) { tick in
                axisText(tickLabel(tick, axis: axis))
                    .offset(y: mapper.y(tick) - Style.tickLabelHeight / 2)
                    .transition(.opacity)
            }
        }
        .frame(height: Style.plotHeight, alignment: .topLeading)
        .clipped()
        .accessibilityHidden(true)
    }

    private func axisText(_ string: String) -> some View {
        Text(string)
            .font(Style.font(11))
            .tracking(Style.tracking)
            .foregroundStyle(Style.tertiaryText)
            .lineLimit(1)
            .fixedSize()
            .frame(height: Style.tickLabelHeight)
    }

    private var xAxis: some View {
        HStack(spacing: 4) {
            ForEach(metrics) { metric in
                Text(metric.title)
                    .font(Style.font(11))
                    .tracking(Style.tracking)
                    .foregroundStyle(Style.tertiaryText)
                    .lineLimit(1)
                    .minimumScaleFactor(0.8)
                    .frame(maxWidth: .infinity)
            }
        }
        .frame(height: Style.tickLabelHeight)
        .accessibilityHidden(true)
    }

    // MARK: Plot

    private var plot: some View {
        ZStack(alignment: .topLeading) {
            ForEach(axis.values, id: \.self) { tick in
                GridLine(isSolid: GrowthAxis.isZero(tick, step: axis.step))
                    .offset(y: mapper.y(tick) - 0.5)
            }
            .accessibilityHidden(true)

            HStack(spacing: 0) {
                ForEach(Array(metrics.enumerated()), id: \.element.id) { index, metric in
                    BarColumn(
                        metric: metric,
                        mapper: mapper,
                        progress: progress,
                        isSelected: selectedIndex == index,
                        isDimmed: selectedIndex != nil && selectedIndex != index
                    )
                    .contentShape(Rectangle())
                    .onTapGesture { select(selectedIndex == index ? nil : index) }
                    .accessibilityElement()
                    .accessibilityLabel("\(metric.title) büyümesi")
                    .accessibilityValue(
                        "\(symbol) \(TurkishPercent.string(metric.value)), "
                            + "\(sectorAverageLabel) \(TurkishPercent.string(metric.sectorAverage))"
                    )
                }
            }

            if let index = selectedIndex {
                let metric = metrics[index]
                TooltipPlacement(
                    columnIndex: index,
                    columnCount: metrics.count,
                    anchorY: min(mapper.clampedY(metric.value), mapper.clampedY(metric.sectorAverage)),
                    gap: Style.tooltipGap
                ) {
                    GrowthTooltip(
                        title: "\(metric.title) Büyümesi",
                        rows: [
                            .init(color: Style.primary, label: symbol, value: metric.value),
                            .init(color: Style.warning, label: sectorAverageLabel, value: metric.sectorAverage),
                        ]
                    )
                }
                .allowsHitTesting(false)
                .accessibilityHidden(true)
                .transition(.opacity)
            }
        }
        .frame(height: Style.plotHeight, alignment: .topLeading)
        .clipped()
        .animation(.easeOut(duration: 0.15), value: selectedIndex)
    }

    // MARK: Helpers

    private func tickLabel(_ tick: Double, axis: GrowthAxis.Ticks) -> String {
        if GrowthAxis.isZero(tick, step: axis.step) { return "0.00" }
        let label = TurkishPercent.string(tick, fractionDigits: axis.fractionDigits)
        // Üst kenardaki etiket, aralığın üstünde kalan değer varsa "+%50" gibi gösterilir.
        let isTopEdge = abs(tick - visible.upperBound) < axis.step * 1e-6
        return isTopEdge && overflowsTop ? "+" + label : label
    }

    private func select(_ index: Int?) {
        guard index != selection else { return }
        selection = index
        if index != nil { Haptics.selection() }
    }

    /// Slider bırakılınca aralığı yuvarlak tick değerlerine oturtur.
    private func snapWindow() {
        let snapped = GrowthAxis.snapped(visible, within: domain)
        withAnimation(.spring(response: 0.35, dampingFraction: 0.9)) { window = snapped }
    }

    private func animateIn() {
        guard progress < 1 else { return }
        if reduceMotion {
            progress = 1
        } else {
            withAnimation(.spring(response: 0.6, dampingFraction: 0.85)) { progress = 1 }
        }
    }
}

// MARK: - Style

enum GrowthChartStyle {
    // Renkler — Figma değişkenleri (dark tema). Uygulamanın token setine bağlayın.
    static let background = Color(chartHex: 0x171C24)          // --Primary Background
    static let secondaryBackground = Color(chartHex: 0x1D242E) // --Secondry Background
    static let primary = Color(chartHex: 0x82DBF7)             // --Primary
    static let warning = Color(chartHex: 0xFF8904)             // --Warning
    static let tertiaryText = Color(chartHex: 0x9CA4AD)        // --Tertiary Text
    static let secondaryText = Color(chartHex: 0xD3DCE6)       // --Secondary Text
    static let border = Color(chartHex: 0x3D4957)              // --Primary Border
    static let neutral8 = Color(chartHex: 0xD3DCE6, opacity: 0x14 / 255) // alpha/--Neutral-8

    static let tracking: CGFloat = -0.05

    static let plotHeight: CGFloat = 160
    static let tickLabelHeight: CGFloat = 13
    static let barWidth: CGFloat = 22
    static let barCornerRadius: CGFloat = 4
    static let markerSize = CGSize(width: 32, height: 6)
    static let tooltipGap: CGFloat = 18
    static let tooltipMinWidth: CGFloat = 126

    // Aralık slider'ı (referans: yatay tarih aralığı slider'ı, dikey + dark temaya uyarlandı).
    static let sliderThumbSize: CGFloat = 24
    static let sliderTrackWidth: CGFloat = 2

    /// SF Pro Rounded.
    static func font(_ size: CGFloat) -> Font {
        .system(size: size, weight: .regular, design: .rounded)
    }
}

private extension Color {
    init(chartHex hex: UInt32, opacity: Double = 1) {
        self.init(
            .sRGB,
            red: Double((hex >> 16) & 0xFF) / 255,
            green: Double((hex >> 8) & 0xFF) / 255,
            blue: Double(hex & 0xFF) / 255,
            opacity: opacity
        )
    }
}

@MainActor
private enum Haptics {
    static func selection() {
        #if canImport(UIKit)
        UISelectionFeedbackGenerator().selectionChanged()
        #endif
    }
}

// MARK: - Axis math

enum GrowthAxis {
    struct Ticks {
        /// Yukarıdan aşağıya.
        let values: [Double]
        let step: Double

        var fractionDigits: Int {
            step >= 1 ? 0 : max(0, Int(ceil(-log10(step) - 1e-9)))
        }
    }

    /// Aralığı ~6 eşit parçaya bölen 1-2-5 serisinden adım.
    static func niceStep(for span: Double) -> Double {
        guard span > 0, span.isFinite else { return 1 }
        let rough = span / 6
        let magnitude = pow(10, floor(log10(rough)))
        let residual = rough / magnitude
        let factor: Double = residual <= 1 ? 1 : residual <= 2 ? 2 : residual <= 5 ? 5 : 10
        return factor * magnitude
    }

    static func ticks(in range: ClosedRange<Double>) -> Ticks {
        let step = niceStep(for: range.upperBound - range.lowerBound)
        let first = (range.lowerBound / step - 1e-9).rounded(.up)
        let last = (range.upperBound / step + 1e-9).rounded(.down)
        guard first <= last else { return Ticks(values: [], step: step) }
        let values = stride(from: last, through: first, by: -1).map { $0 * step }
        return Ticks(values: values, step: step)
    }

    static func isZero(_ value: Double, step: Double) -> Bool {
        abs(value) < step * 1e-6
    }

    /// Aralığı dışa doğru en yakın tick katlarına yuvarlar.
    static func snapped(_ range: ClosedRange<Double>, within domain: ClosedRange<Double>) -> ClosedRange<Double> {
        let step = niceStep(for: range.upperBound - range.lowerBound)
        let lower = max((range.lowerBound / step + 1e-9).rounded(.down) * step, domain.lowerBound)
        let upper = min((range.upperBound / step - 1e-9).rounded(.up) * step, domain.upperBound)
        return lower < upper ? lower...upper : range
    }

    /// Tüm değerleri ve 0'ı kapsayan, uçları yuvarlak aralık (ör. -8,6 … 512 → -10 … 600).
    static func domain(for metrics: [GrowthMetric]) -> ClosedRange<Double> {
        let values = metrics.flatMap { [$0.value, $0.sectorAverage] }
        let lower = -niceCeil(-min(values.min() ?? 0, 0))
        let upper = niceCeil(max(values.max() ?? 0, 0))
        return lower < upper ? lower...upper : lower...(lower + 10)
    }

    private static func niceCeil(_ value: Double) -> Double {
        guard value > 0 else { return 0 }
        let magnitude = pow(10, floor(log10(value)))
        let factors: [Double] = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]
        let factor = factors.first { $0 * magnitude >= value - 1e-9 } ?? 10
        return factor * magnitude
    }
}

/// Değer ↔ slider konumu (0 = alt, 1 = üst). Simetrik logaritmik ölçek: %0–%30 ile %0–%1000
/// aralıkları aynı slider üzerinde rahatça seçilebilir.
private struct SliderScale {
    let domain: ClosedRange<Double>

    private func f(_ v: Double) -> Double { (v < 0 ? -1 : 1) * log10(1 + abs(v)) }
    private func inverse(_ u: Double) -> Double { (u < 0 ? -1 : 1) * (pow(10, abs(u)) - 1) }

    func position(of value: Double) -> Double {
        let lo = f(domain.lowerBound), hi = f(domain.upperBound)
        guard hi > lo else { return 0 }
        return min(max((f(value) - lo) / (hi - lo), 0), 1)
    }

    func value(at position: Double) -> Double {
        if position <= 0 { return domain.lowerBound }
        if position >= 1 { return domain.upperBound }
        let lo = f(domain.lowerBound), hi = f(domain.upperBound)
        return inverse(lo + position * (hi - lo))
    }
}

/// Değer → plot içindeki y koordinatı. Uç değerler, etiket satırlarının ortasına
/// hizalı olacak şekilde üstten/alttan yarım etiket yüksekliği kadar içeriden başlar.
private struct ValueMapper {
    let range: ClosedRange<Double>
    let height: CGFloat = GrowthChartStyle.plotHeight
    let inset: CGFloat = GrowthChartStyle.tickLabelHeight / 2

    func y(_ value: Double) -> CGFloat {
        let span = range.upperBound - range.lowerBound
        guard span > 0 else { return height / 2 }
        let t = CGFloat((range.upperBound - value) / span)
        return inset + t * (height - 2 * inset)
    }

    func clampedY(_ value: Double) -> CGFloat {
        min(max(y(value), 0), height)
    }
}

// MARK: - Pieces

private struct LegendItem: View {
    let color: Color
    let label: String

    var body: some View {
        HStack(spacing: 6) {
            Circle().fill(color).frame(width: 8, height: 8)
            Text(label)
                .font(GrowthChartStyle.font(13))
                .tracking(GrowthChartStyle.tracking)
                .foregroundStyle(GrowthChartStyle.tertiaryText)
                .frame(height: 16)
        }
    }
}

/// Izgara çizgisi: sıfır düz, diğerleri kesikli.
private struct GridLine: View {
    let isSolid: Bool

    var body: some View {
        HorizontalLine()
            .stroke(
                GrowthChartStyle.border,
                style: isSolid
                    ? StrokeStyle(lineWidth: 0.3)
                    : StrokeStyle(lineWidth: 0.3, dash: [3.95, 3.95], dashPhase: 1.975)
            )
            .frame(height: 1)
    }

    private struct HorizontalLine: Shape {
        func path(in rect: CGRect) -> Path {
            var path = Path()
            path.move(to: CGPoint(x: rect.minX, y: rect.midY))
            path.addLine(to: CGPoint(x: rect.maxX, y: rect.midY))
            return path
        }
    }
}

private struct BarColumn: View {
    let metric: GrowthMetric
    let mapper: ValueMapper
    let progress: CGFloat
    let isSelected: Bool
    let isDimmed: Bool

    private typealias Style = GrowthChartStyle

    var body: some View {
        let zeroY = mapper.y(0)
        let valueY = mapper.y(metric.value * progress)
        let rawTop = min(valueY, zeroY)
        let rawBottom = max(valueY, zeroY)
        let top = min(max(rawTop, 0), mapper.height)
        let bottom = min(max(rawBottom, 0), mapper.height)
        let markerY = mapper.y(metric.sectorAverage * progress)
        let markerHalf = Style.markerSize.height / 2
        let markerCenter = min(max(markerY, markerHalf), mapper.height - markerHalf)

        ZStack(alignment: .top) {
            RoundedRectangle(cornerRadius: 6)
                .fill(Style.neutral8)
                .padding(.horizontal, 6)
                .opacity(isSelected ? 1 : 0)

            // Görünen aralığın dışına taşan kenar düz çizilir.
            BarShape(
                topRadius: rawTop < 0 ? 0 : Style.barCornerRadius,
                bottomRadius: rawBottom > mapper.height ? 0 : Style.barCornerRadius
            )
            .fill(Style.primary)
            .frame(width: Style.barWidth, height: bottom - top)
            .offset(y: top)

            Capsule()
                .fill(Style.background)
                .overlay(Capsule().strokeBorder(Style.warning, lineWidth: 1))
                .frame(width: Style.markerSize.width, height: Style.markerSize.height)
                .offset(y: markerCenter - markerHalf)
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .top)
        .opacity(isDimmed ? 0.4 : 1)
    }
}

/// Köşe yarıçapları ayrı ayrı verilebilen bar. Kırpılan kenar 0 yarıçapla düz çizilir.
private struct BarShape: Shape {
    var topRadius: CGFloat
    var bottomRadius: CGFloat

    var animatableData: AnimatablePair<CGFloat, CGFloat> {
        get { AnimatablePair(topRadius, bottomRadius) }
        set { topRadius = newValue.first; bottomRadius = newValue.second }
    }

    func path(in rect: CGRect) -> Path {
        let limit = min(rect.width, rect.height) / 2
        let t = min(topRadius, limit)
        let b = min(bottomRadius, limit)
        var path = Path()
        path.move(to: CGPoint(x: rect.minX + t, y: rect.minY))
        path.addLine(to: CGPoint(x: rect.maxX - t, y: rect.minY))
        path.addArc(tangent1End: CGPoint(x: rect.maxX, y: rect.minY),
                    tangent2End: CGPoint(x: rect.maxX, y: rect.minY + t), radius: t)
        path.addLine(to: CGPoint(x: rect.maxX, y: rect.maxY - b))
        path.addArc(tangent1End: CGPoint(x: rect.maxX, y: rect.maxY),
                    tangent2End: CGPoint(x: rect.maxX - b, y: rect.maxY), radius: b)
        path.addLine(to: CGPoint(x: rect.minX + b, y: rect.maxY))
        path.addArc(tangent1End: CGPoint(x: rect.minX, y: rect.maxY),
                    tangent2End: CGPoint(x: rect.minX, y: rect.maxY - b), radius: b)
        path.addLine(to: CGPoint(x: rect.minX, y: rect.minY + t))
        path.addArc(tangent1End: CGPoint(x: rect.minX, y: rect.minY),
                    tangent2End: CGPoint(x: rect.minX + t, y: rect.minY), radius: t)
        path.closeSubpath()
        return path
    }
}

// MARK: - Range slider

/// Plot yüksekliğinde dikey, iki tutamaçlı aralık slider'ı.
/// Üst tutamaç görünen aralığın üst sınırını, alt tutamaç alt sınırını belirler.
private struct VerticalRangeSlider: View {
    @Binding var range: ClosedRange<Double>
    let scale: SliderScale
    let format: (Double) -> String
    let onEditingEnded: () -> Void

    private enum Thumb { case upper, lower }

    @State private var activeThumb: Thumb?
    @State private var grabOffset: CGFloat = 0

    private typealias Style = GrowthChartStyle
    private let size = Style.sliderThumbSize
    private let height = Style.plotHeight

    private var travel: CGFloat { height - size }
    /// Tutamaçlar üst üste binmesin.
    private var minGap: Double { Double(size / travel) }

    private var upperPosition: Double { scale.position(of: range.upperBound) }
    private var lowerPosition: Double { scale.position(of: range.lowerBound) }

    private func centerY(_ position: Double) -> CGFloat {
        size / 2 + CGFloat(1 - position) * travel
    }

    var body: some View {
        let upperY = centerY(upperPosition)
        let lowerY = centerY(lowerPosition)

        ZStack(alignment: .top) {
            Capsule()
                .fill(Style.border)
                .frame(width: Style.sliderTrackWidth, height: travel)
                .offset(y: size / 2)

            Capsule()
                .fill(Style.primary)
                .frame(width: Style.sliderTrackWidth, height: max(lowerY - upperY, 0))
                .offset(y: upperY)

            thumb(.upper, centerY: upperY)
            thumb(.lower, centerY: lowerY)
        }
        .frame(width: size, height: height, alignment: .top)
        .coordinateSpace(name: "growth-range-slider")
    }

    private func thumb(_ thumb: Thumb, centerY: CGFloat) -> some View {
        SliderThumb(isActive: activeThumb == thumb)
            .frame(width: size, height: size)
            // Parmakla tutmayı kolaylaştırmak için dokunma alanını büyüt.
            .contentShape(Rectangle().inset(by: -8))
            .offset(y: centerY - size / 2)
            .highPriorityGesture(
                DragGesture(minimumDistance: 0, coordinateSpace: .named("growth-range-slider"))
                    .onChanged { value in
                        if activeThumb == nil {
                            activeThumb = thumb
                            grabOffset = value.startLocation.y - centerY
                        }
                        move(thumb, toY: value.location.y - grabOffset)
                    }
                    .onEnded { _ in
                        activeThumb = nil
                        onEditingEnded()
                    }
            )
            .accessibilityElement()
            .accessibilityLabel(thumb == .upper ? "Üst sınır" : "Alt sınır")
            .accessibilityValue(format(thumb == .upper ? range.upperBound : range.lowerBound))
            .accessibilityAdjustableAction { direction in
                let current = thumb == .upper ? upperPosition : lowerPosition
                let delta = direction == .increment ? 0.05 : -0.05
                move(thumb, toPosition: current + delta)
                onEditingEnded()
            }
    }

    private func move(_ thumb: Thumb, toY y: CGFloat) {
        move(thumb, toPosition: 1 - Double((y - size / 2) / travel))
    }

    private func move(_ thumb: Thumb, toPosition position: Double) {
        switch thumb {
        case .upper:
            let p = min(max(position, lowerPosition + minGap), 1)
            range = range.lowerBound...scale.value(at: p)
        case .lower:
            let p = min(max(position, 0), upperPosition - minGap)
            range = scale.value(at: p)...range.upperBound
        }
    }
}

private struct SliderThumb: View {
    let isActive: Bool

    private typealias Style = GrowthChartStyle

    var body: some View {
        ZStack {
            Circle()
                .fill(Style.secondaryBackground)
                .overlay(Circle().strokeBorder(Style.border, lineWidth: 0.5))
                .shadow(color: .black.opacity(0.35), radius: 3, y: 1)
            // Tutamaç çizgileri (referanstaki "||", dikey slider için yatay).
            VStack(spacing: 3) {
                Capsule().frame(width: 9, height: 1)
                Capsule().frame(width: 9, height: 1)
            }
            .foregroundStyle(Style.tertiaryText)
        }
        .scaleEffect(isActive ? 1.12 : 1)
        .animation(.easeOut(duration: 0.12), value: isActive)
    }
}

// MARK: - Tooltip

private struct GrowthTooltip: View {
    struct Row: Identifiable {
        var id: String { label }
        let color: Color
        let label: String
        let value: Double
    }

    let title: String
    let rows: [Row]

    private typealias Style = GrowthChartStyle

    var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            Text(title)
                .foregroundStyle(Style.tertiaryText)
            ForEach(rows) { row in
                HStack(spacing: 4) {
                    Circle().fill(row.color).frame(width: 8, height: 8)
                    Text(row.label)
                        .foregroundStyle(Style.tertiaryText)
                    Spacer(minLength: 4)
                    Text(TurkishPercent.string(row.value))
                        .foregroundStyle(Style.secondaryText)
                        .monospacedDigit()
                }
            }
        }
        .font(Style.font(11))
        .tracking(Style.tracking)
        .lineLimit(1)
        .padding(10)
        .frame(minWidth: Style.tooltipMinWidth, alignment: .leading)
        .fixedSize()
        .background(RoundedRectangle(cornerRadius: 10).fill(Style.secondaryBackground))
        .overlay(RoundedRectangle(cornerRadius: 10).strokeBorder(Style.border, lineWidth: 0.5))
    }
}

/// Tooltip'i seçili kolonun sağına yerleştirir; sığmazsa soluna alır.
/// Dikeyde verinin en yüksek noktasına ortalanır ve plot sınırları içinde tutulur.
private struct TooltipPlacement: Layout {
    let columnIndex: Int
    let columnCount: Int
    let anchorY: CGFloat
    let gap: CGFloat
    var overflowAllowance: CGFloat = 8

    func sizeThatFits(proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) -> CGSize {
        proposal.replacingUnspecifiedDimensions()
    }

    func placeSubviews(in bounds: CGRect, proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) {
        guard let tooltip = subviews.first, columnCount > 0 else { return }
        let size = tooltip.sizeThatFits(.unspecified)
        let columnWidth = bounds.width / CGFloat(columnCount)
        let centerX = bounds.minX + columnWidth * (CGFloat(columnIndex) + 0.5)

        // Sağdaki boşluğa biraz taşmasına izin ver; böylece orta kolonlar sağda açılır.
        var x = centerX + gap
        if x + size.width > bounds.maxX + overflowAllowance { x = centerX - gap - size.width }
        x = max(x, bounds.minX)

        let y = min(max(bounds.minY + anchorY - size.height / 2, bounds.minY), bounds.maxY - size.height)
        tooltip.place(at: CGPoint(x: x, y: y), proposal: ProposedViewSize(size))
    }
}

// MARK: - Formatting

/// Türkçe yüzde biçimi: %14,84 · -%8,24 · %1.000
public enum TurkishPercent {
    public static func string(_ value: Double, fractionDigits: Int = 2) -> String {
        let number = abs(value).formatted(
            .number
                .precision(.fractionLength(fractionDigits))
                .locale(Locale(identifier: "tr_TR"))
        )
        // Yuvarlanınca sıfır olan küçük negatifler "-%0,00" yazılmasın.
        let isNegative = (value * pow(10, Double(fractionDigits))).rounded() < 0
        return (isNegative ? "-%" : "%") + number
    }
}

// MARK: - Preview

extension GrowthMetric {
    /// Figma'daki örnek değerler.
    static let sample: [GrowthMetric] = [
        GrowthMetric(title: "Faaliyet Karı", value: 43.67, sectorAverage: 34.20),
        GrowthMetric(title: "Hasılat", value: 38.78, sectorAverage: 25.60),
        GrowthMetric(title: "FAVÖK", value: 12.65, sectorAverage: 16.20),
        GrowthMetric(title: "Net Kar", value: -8.57, sectorAverage: -3.04),
        GrowthMetric(title: "Özkaynak", value: 61.40, sectorAverage: 23.10),
    ]

    /// Uç değerli örnek: Net Kar %512 büyürken diğerleri %5–%45 arasında.
    static let sampleWithOutlier: [GrowthMetric] = [
        GrowthMetric(title: "Faaliyet Karı", value: 43.67, sectorAverage: 34.20),
        GrowthMetric(title: "Hasılat", value: 5.12, sectorAverage: 25.60),
        GrowthMetric(title: "FAVÖK", value: 12.65, sectorAverage: 16.20),
        GrowthMetric(title: "Net Kar", value: 512.40, sectorAverage: 18.30),
        GrowthMetric(title: "Özkaynak", value: -8.57, sectorAverage: 23.10),
    ]
}

struct GrowthBarChart_Previews: PreviewProvider {
    static var previews: some View {
        Group {
            // Canlı önizlemede (Live) kolonlara dokunup sağdaki slider'ı sürükleyebilirsiniz.
            GrowthBarChart(
                symbol: "AEFES", sectorName: "Gıda", metrics: GrowthMetric.sampleWithOutlier,
                animatesOnAppear: false
            )
            .previewDisplayName("Uç değer")

            GrowthBarChart(
                symbol: "AEFES", sectorName: "Gıda", metrics: GrowthMetric.sampleWithOutlier,
                initialWindow: -10...50, initialSelection: 2, animatesOnAppear: false
            )
            .previewDisplayName("Yakınlaştırılmış + Tooltip")
        }
        .frame(width: 393)
        .padding(.vertical, 24)
        .background(GrowthChartStyle.background)
        .previewLayout(.sizeThatFits)
    }
}
