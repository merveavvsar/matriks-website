// Finansal tablolar (hisse detay → Finansal Veriler).
// Nakit akış tablosu ve gelir tablosu kullanıcının gönderdiği tablolardan aktarıldı (değerler ₺, aynen). Tamamı büyük harf olan
// kalem adları, diğerleri gibi kelime başları büyük olacak şekilde yazıldı (kullanıcı isteği).
// TODO: Dönem başlıkları görselde yoktu, geçici. Tablo şimdilik tüm hisselerde aynı; veri servisine bağlanacak.

export type FinancialRow = {
  label: string;
  /** Dönem değerleri, kaynaktaki biçimiyle ("-" = veri yok) */
  values: string[];
  children?: FinancialRow[];
};

// Dönem başlıkları AA.YYYY (Figma 5952:42211)
export const FINANCIAL_PERIODS = ["06.2026", "03.2026", "12.2025", "09.2025"];

/** "a|b|c|d" → satır */
const r = (label: string, values: string, children?: FinancialRow[]): FinancialRow => ({
  label,
  values: values.split("|"),
  children,
});

export const cashFlow: FinancialRow[] = [
  r("Nakit Akış Tablosu (Dolaylı Yöntem)", "0|0|0|0"),
  r("İşletme Faaliyetlerinden Nakit Akışları", "25.714.597.000|34.153.496.000|-184.762.000|12.143.061.000", [
    r("Dönem Karı (Zararı)", "20.106.097.000|17.336.527.000|4.524.638.000|14.068.480.000", [
      r("Sürdürülen Faaliyetlerden Dönem Karı (Zararı)", "20.106.097.000|17.336.527.000|4.524.638.000|14.068.480.000"),
      r("Durdurulan Faaliyetlerden Dönem Karı (Zararı)", "0|0|0|0"),
    ]),
    r(
      "Dönem Net Karı (Zararı) Mutabakatı İle İlgili Düzeltmeler",
      "10.121.778.000|19.375.273.000|4.208.598.000|11.757.684.000",
      [
        r(
          "Amortisman ve İtfa Gideri İle İlgili Düzeltmeler",
          "9.559.578.000|13.153.256.000|3.783.192.000|8.423.980.000"
        ),
        r("Değer Düşüklüğü (İptali) İle İlgili Düzeltmeler", "128.486.000|222.347.000|78.249.000|238.948.000"),
        r("Karşılıklar İle İlgili Düzeltmeler", "625.803.000|1.548.301.000|326.615.000|686.310.000", [
          r(
            "Çalışanlara Sağlanan Faydalara İlişkin Karşılıklar (İptali) ile İlgili Düzeltmeler",
            "878.219.000|1.124.305.000|481.799.000|906.558.000"
          ),
          r(
            "Diğer Karşılıklar (İptalleri) ile İlgili Düzeltmeler",
            "-252.416.000|423.996.000|-155.184.000|-220.248.000"
          ),
        ]),
        r("Pazarlıklı Satın Alım Sonucu Oluşan Kazanç ile İlgili Düzeltmeler", "-|0|-|-"),
        r(
          "Faiz (Gelirleri) ve Giderleri İle İlgili Düzeltmeler",
          "14.443.031.000|18.944.422.000|3.449.385.000|8.042.245.000",
          [r("Faiz Giderleri ile İlgili Düzeltmeler", "14.443.031.000|18.944.422.000|3.449.385.000|8.042.245.000")]
        ),
        r(
          "Gerçekleşmemiş Yabancı Para Çevrim Farkları İle İlgili Düzeltmeler",
          "394.794.000|401.069.000|-83.141.000|104.453.000"
        ),
        r(
          "Gerçeğe Uygun Değer Kayıpları (Kazançları) İle İlgili Düzeltmeler",
          "227.136.000|355.168.000|221.443.000|864.162.000",
          [
            r(
              "Türev Finansal Araçların Gerçeğe Uygun Değer Kayıpları (Kazançları) ile İlgili Düzeltmeler",
              "227.136.000|355.168.000|221.443.000|864.162.000"
            ),
          ]
        ),
        r(
          "Özkaynak Yöntemiyle Değerlenen Yatırımların Dağıtılmamış Karları ile İlgili Düzeltmeler",
          "-6.781.000|-5.290.000|-828.000|-216.000"
        ),
        r("Vergi (Geliri) Gideri İle İlgili Düzeltmeler", "4.114.100.000|8.266.318.000|2.482.285.000|5.954.759.000"),
        r(
          "Duran Varlıkların Elden Çıkarılmasından Kaynaklanan Kayıplar (Kazançlar) İle İlgili Düzeltmeler",
          "37.393.000|42.077.000|-9.564.000|22.671.000"
        ),
        r(
          "İştirak, İş ortaklığı ve Finansal Yatırımların Elden Çıkarılmasından veya Paylarındaki Değişim Sebebi ile Oluşan Kayıplar (Kazançlar) ile İlgili Düzeltmeler",
          "-3.626.573.000|-|0|0"
        ),
        r(
          "Parasal Pozisyon Kazanç ve Kayıplarıyla İlgili Düzeltmeler",
          "-15.766.565.000|-19.627.243.000|-6.052.724.000|-12.589.261.000"
        ),
        r("Kar (Zarar) Mutabakatı İle İlgili Diğer Düzeltmeler", "-8.624.000|-3.925.152.000|13.686.000|9.633.000"),
      ]
    ),
    r("İşletme Sermayesinde Gerçekleşen Değişimler", "-2.386.353.000|2.255.346.000|-6.821.115.000|-9.106.056.000", [
      r(
        "Ticari Alacaklardaki Azalış (Artış) ile İlgili Düzeltmeler",
        "-15.342.445.000|-4.219.622.000|-11.031.634.000|-24.377.093.000"
      ),
      r(
        "Faaliyetlerle İlgili Diğer Alacaklardaki Azalış (Artış) ile İlgili Düzeltmeler",
        "1.827.203.000|3.627.691.000|1.501.394.000|1.563.503.000"
      ),
      r(
        "Stoklardaki Azalışlar (Artışlar) İle İlgili Düzeltmeler",
        "4.792.666.000|1.259.031.000|1.278.818.000|-2.857.625.000"
      ),
      r(
        "Ticari Borçlardaki Artış (Azalış) ile İlgili Düzeltmeler",
        "6.715.293.000|3.045.971.000|3.013.100.000|13.860.186.000"
      ),
      r(
        "Faaliyetler ile İlgili Diğer Borçlardaki Artış (Azalış) ile İlgili Düzeltmeler",
        "-379.070.000|-1.457.725.000|-1.582.793.000|2.704.973.000"
      ),
    ]),
    r("Faaliyetlerden Elde Edilen Nakit Akışları", "27.841.522.000|38.967.146.000|1.912.121.000|16.720.108.000"),
    r(
      "Çalışanlara Sağlanan Faydalara İlişkin Karşılıklar Kapsamında Yapılan Ödemeler",
      "-336.957.000|-599.427.000|-144.096.000|-300.817.000"
    ),
    r("Diğer Karşılıklara İlişkin Ödemeler", "-43.000|-3.163.000|0|-142.900.000"),
    r("Vergi İadeleri (Ödemeleri)", "-1.789.925.000|-4.211.060.000|-1.952.787.000|-4.133.330.000"),
  ]),
  r(
    "Yatırım Faaliyetlerinden Kaynaklanan Nakit Akışları",
    "-42.565.657.000|-47.097.819.000|-3.348.780.000|-9.697.648.000",
    [
      r("Bağlı Ortaklıkların Kontrolünün Elde Edilmesine Yönelik Alışlara İlişkin Nakit Çıkışları", "0|0|-|0"),
      r(
        "İştiraklar ve/veya İş Ortaklıkları Pay Alımı veya Sermaye Artırımı Sebebiyle Oluşan Nakit Çıkışları",
        "0|0|-|0"
      ),
      r(
        "Maddi ve Maddi Olmayan Duran Varlıkların Satışından Kaynaklanan Nakit Girişleri",
        "357.203.000|757.172.000|157.356.000|432.458.000",
        [
          r(
            "Maddi Duran Varlıkların Satışından Kaynaklanan Nakit Girişleri",
            "357.203.000|757.172.000|157.356.000|432.458.000"
          ),
        ]
      ),
      r(
        "Maddi ve Maddi Olmayan Duran Varlıkların Alımından Kaynaklanan Nakit Çıkışları",
        "-14.156.034.000|-19.111.074.000|-3.506.136.000|-10.130.106.000",
        [
          r(
            "Maddi Duran Varlık Alımından Kaynaklanan Nakit Çıkışları",
            "-14.156.034.000|-19.111.074.000|-3.506.136.000|-10.130.106.000"
          ),
        ]
      ),
      r("Verilen Nakit Avans ve Borçlar", "0|0|0|-", [
        r("İlişkili Taraflara Verilen Nakit Avans ve Borçlar", "-|0|-|-"),
      ]),
      r("Diğer Nakit Girişleri (Çıkışları)", "-28.766.826.000|-28.743.917.000|0|0"),
    ]
  ),
  r("Finansman Faaliyetlerinden Nakit Akışları", "-8.571.113.000|-20.283.573.000|-2.460.437.000|-3.786.587.000", [
    r(
      "Bağlı Ortaklıklardaki Kontrolün Kaybına Yol Açmayan Şekilde Ortaklık Payları Değişmelerinden Kaynaklanan Nakit Çıkışları",
      "0|0|0|0"
    ),
    r("Borçlanmadan Kaynaklanan Nakit Girişleri", "87.927.639.000|110.411.280.000|22.485.312.000|59.146.550.000"),
    r("Borç Ödemelerine İlişkin Nakit Çıkışları", "-77.160.504.000|-107.610.285.000|-21.252.432.000|-51.670.532.000"),
    r(
      "Kira Sözleşmelerinden Kaynaklanan Borç Ödemelerine İlişkin Nakit Çıkışları",
      "-792.998.000|-1.290.708.000|-667.917.000|-1.117.085.000"
    ),
    r("Türev Araçlardan Nakit Girişleri", "21.610.000|16.217.000|175.000|0"),
    r("Türev Araçlardan Nakit Çıkışları", "0|-78.955.000|-164.217.000|-183.596.000"),
    r("Ödenen Temettüler", "-2.476.382.000|-2.665.429.000|-5.330.000|-3.127.011.000"),
    r("Ödenen Faiz", "-16.705.983.000|-22.363.096.000|-3.792.734.000|-8.630.960.000"),
    r("Alınan Faiz", "2.639.923.000|3.737.372.000|867.968.000|1.640.796.000"),
    r("Diğer Nakit Girişleri (Çıkışları)", "-2.024.418.000|-439.969.000|68.738.000|155.251.000"),
  ]),
  r(
    "Yabancı Para Çevrim Farklarının Etkisinden Önce Nakit ve Nakit Benzerlerindeki Net Artış (Azalış)",
    "-25.422.173.000|-33.227.896.000|-5.993.979.000|-1.341.174.000"
  ),
  r(
    "Yabancı Para Çevrim Farklarının Nakit ve Nakit Benzerleri Üzerindeki Etkisi",
    "1.028.295.000|754.592.000|-2.767.235.000|-2.220.304.000"
  ),
  r(
    "Nakit ve Nakit Benzerlerindeki Net Artış (Azalış)",
    "-24.393.878.000|-32.473.304.000|-8.761.214.000|-3.561.478.000"
  ),
  r("Dönem Başı Nakit ve Nakit Benzerleri", "67.848.638.000|70.803.189.000|40.846.048.000|43.710.912.000"),
  r("Dönem Sonu Nakit ve Nakit Benzerleri", "42.312.910.000|37.119.272.000|32.084.834.000|40.149.434.000"),
  r("Nakit ve Nakit Benzerlerine İlişkin Enflasyon Etkisi", "-1.141.850.000|-1.210.613.000|-|-"),
];

export const incomeStatement: FinancialRow[] = [
  r("Kar veya Zarar Tablosu", "0|0|0|0"),
  r("Kar veya Zarar Kısmı", "0|0|0|0", [
    r("Hasılat", "188.622.454.000|243.847.131.000|62.424.703.000|154.294.387.000"),
    r("Satışların Maliyeti", "-118.254.345.000|-151.921.187.000|-40.051.844.000|-95.844.372.000"),
    r("Ticari Faaliyetlerden Brüt Kar (Zarar)", "70.368.109.000|91.925.944.000|22.372.859.000|58.450.015.000"),
    r("Finans Sektörü Faaliyetleri Hasılatı", "0|-|-|-"),
    r("Finans Sektörü Faaliyetlerinden Brüt Kar (Zarar)", "0|-|-|-"),
    r("Brüt Kar (Zarar)", "70.368.109.000|91.925.944.000|22.372.859.000|58.450.015.000"),
    r("Genel Yönetim Giderleri", "-13.354.541.000|-18.811.498.000|-5.425.063.000|-11.782.570.000"),
    r("Pazarlama Giderleri", "-34.480.148.000|-46.722.557.000|-12.665.831.000|-29.013.710.000"),
    r("Esas Faaliyetlerden Diğer Gelirler", "3.748.739.000|5.533.987.000|1.583.090.000|3.120.844.000"),
    r("Esas Faaliyetlerden Diğer Giderler", "-3.749.087.000|-6.196.397.000|-1.571.930.000|-3.311.807.000"),
    r("Esas Faaliyet Karı (Zararı)", "22.533.072.000|25.729.479.000|4.293.125.000|17.462.772.000"),
    r("Yatırım Faaliyetlerinden Gelirler", "3.794.596.000|4.018.052.000|57.229.000|84.867.000"),
    r("Yatırım Faaliyetlerinden Giderler", "-329.474.000|-381.784.000|-32.518.000|-214.049.000"),
    r(
      "Özkaynak Yöntemiyle Değerlenen Yatırımların Karlarından (Zararlarından) Paylar",
      "6.781.000|5.290.000|828.000|216.000"
    ),
    r(
      "Finansman Geliri (Gideri) Öncesi Faaliyet Karı (Zararı)",
      "26.004.975.000|29.371.037.000|4.318.664.000|17.333.806.000"
    ),
    r("Finansman Gelirleri", "5.759.465.000|7.706.197.000|1.472.342.000|3.063.376.000"),
    r("Finansman Giderleri", "-20.546.667.000|-27.151.105.000|-5.287.767.000|-12.470.348.000"),
    r("Net Parasal Pozisyon Kazançları (Kayıpları)", "13.002.424.000|15.676.716.000|6.503.684.000|12.096.405.000"),
    r(
      "Sürdürülen Faaliyetler Vergi Öncesi Karı (Zararı)",
      "24.220.197.000|25.602.845.000|7.006.923.000|20.023.239.000"
    ),
    r("Sürdürülen Faaliyetler Vergi (Gideri) Geliri", "-4.114.100.000|-8.266.318.000|-2.482.285.000|-5.954.759.000", [
      r("Dönem Vergi (Gideri) Geliri", "-4.662.694.000|-6.486.482.000|-3.413.702.000|-5.998.274.000"),
      r("Ertelenmiş Vergi (Gideri) Geliri", "548.594.000|-1.779.836.000|931.417.000|43.515.000"),
    ]),
    r("Sürdürülen Faaliyetler Dönem Karı (Zararı)", "20.106.097.000|17.336.527.000|4.524.638.000|14.068.480.000"),
    r("Dönem Karı (Zararı)", "20.106.097.000|17.336.527.000|4.524.638.000|14.068.480.000"),
    r("Dönem Karının (Zararının) Dağılımı", "0|0|0|0", [
      r("Kontrol Gücü Olmayan Paylar", "8.517.248.000|8.379.671.000|2.514.946.000|6.793.213.000"),
      r("Ana Ortaklık Payları", "11.588.849.000|8.956.856.000|2.009.692.000|7.275.267.000"),
    ]),
  ]),
  r("Pay Başına Kazanç", "0|0|0|0", [
    r("Pay Başına Kazanç", "0|0|0|0", [
      r("Pay Başına Kazanç", "0|0|0|0"),
      r("Pay Başına Kazanç (Zarar)", "0|0|0|0", [
        r("Sürdürülen Faaliyetlerden Pay Başına Kazanç (Zarar)", "0|0|-|0", [
          r("Sürdürülen Faaliyetlerden Pay Başına Kazanç (Zarar) (Tam TL)", "2|2|-|1"),
        ]),
      ]),
      r("Sulandırılmış Pay Başına Kazanç (Zarar)", "0|0|0|0"),
    ]),
  ]),
  r("Diğer Kapsamlı Gelir Tablosu", "0|0|0|0"),
  r("Dönem Karı (Zararı)", "20.106.097.000|17.336.527.000|4.524.638.000|14.068.480.000"),
  r("Diğer Kapsamlı Gelirler", "0|0|0|0", [
    r("Kar veya Zararda Yeniden Sınıflandırılmayacaklar", "0|35.902.000|0|0", [
      r("Tanımlanmış Fayda Planları Yeniden Ölçüm Kazançları (Kayıpları)", "0|47.870.000|0|0"),
      r("Kar veya Zararda Yeniden Sınıflandırılmayacak Diğer Kapsamlı Gelire İlişkin Vergiler", "0|-11.968.000|0|0", [
        r("Ertelenmiş Vergi (Gideri) Geliri", "0|-11.968.000|0|0"),
      ]),
    ]),
    r(
      "Kar veya Zarar Olarak Yeniden Sınıflandırılacaklar",
      "-17.841.756.000|-17.908.913.000|-9.662.676.000|-15.358.856.000",
      [
        r(
          "Yurtdışındaki İşletmelerin Çevrimine İlişkin Yabancı Para Çevrim Farkları",
          "-12.229.287.000|-11.040.182.000|-8.583.048.000|-12.384.886.000",
          [
            r(
              "Yurtdışındaki İşletmelerin Çevrimine İlişkin Yabancı Para Çevrim Farklarından Kazançlar (Kayıplar)",
              "-12.229.287.000|-11.040.182.000|-8.583.048.000|-12.384.886.000"
            ),
          ]
        ),
        r(
          "Nakit Akış Riskinden Korunmaya İlişkin Diğer Kapsamlı Gelir (Gider)",
          "-40.960.000|5.921.000|248.185.000|-40.363.000",
          [r("Nakit Akış Riskinden Korunma Kazançları (Kayıpları)", "-40.960.000|5.921.000|248.185.000|-40.363.000")]
        ),
        r(
          "Yurtdışındaki İşletmeye İlişkin Net Yatırım Riskinden Korunma ile İlgili Diğer Kapsamlı Gelir (Gider)",
          "-7.424.446.000|-9.164.229.000|-1.695.134.000|-3.898.084.000",
          [
            r(
              "Yurtdışındaki İşletmeye İlişkin Net Yatırım Riskinden Korunma Kazançları (Kayıpları)",
              "-7.424.446.000|-9.164.229.000|-1.695.134.000|-3.898.084.000"
            ),
          ]
        ),
        r(
          "Kar veya Zararda Yeniden Sınıflandırılacak Diğer Kapsamlı Gelire İlişkin Vergiler",
          "1.852.937.000|2.289.577.000|367.321.000|964.477.000",
          [r("Ertelenmiş Vergi (Gideri) Geliri", "1.852.937.000|2.289.577.000|367.321.000|964.477.000")]
        ),
      ]
    ),
  ]),
  r("Diğer Kapsamlı Gelir (Gider)", "-17.841.756.000|-17.873.011.000|-9.662.676.000|-15.358.856.000"),
  r("Toplam Kapsamlı Gelir (Gider)", "2.264.341.000|-536.484.000|-5.138.038.000|-1.290.376.000"),
  r("Toplam Kapsamlı Gelirin Dağılımı", "0|0|0|0", [
    r("Kontrol Gücü Olmayan Paylar", "5.555.609.000|-15.615.000|-4.943.764.000|-1.085.857.000"),
    r("Ana Ortaklık Payları", "-3.291.268.000|-520.869.000|-194.274.000|-204.519.000"),
  ]),
];

// Bilanço: gönderilen görsel Kısa Vadeli Yükümlülükler'in ara toplamında bitiyordu.
// TODO: Uzun vadeli yükümlülükler, özkaynaklar ve toplam kaynaklar eklenecek.
const NONE = "|||"; // değeri olmayan başlık satırı

export const balanceSheet: FinancialRow[] = [
  r("Varlıklar", NONE, [
    r("Dönen Varlıklar", "121.156.039.000|128.501.454.000|118.820.620.000|149.313.957.000", [
      r("Nakit ve Nakit Benzerleri", "42.419.278.000|43.775.845.000|32.113.219.000|40.182.157.000"),
      r("Finansal Yatırımlar", "2.019.737.000|504.728.000|367.864.000|331.312.000"),
      r("Ticari Alacaklar", "37.079.744.000|31.715.354.000|40.630.047.000|56.092.247.000", [
        r("İlişkili Taraflardan Ticari Alacaklar", "3.870.299.000|2.707.415.000|3.195.136.000|4.693.333.000"),
        r(
          "İlişkili Olmayan Taraflardan Ticari Alacaklar",
          "33.209.445.000|29.007.939.000|37.434.911.000|51.398.914.000"
        ),
      ]),
      r("Diğer Alacaklar", "1.277.456.000|1.355.261.000|1.127.724.000|1.131.548.000", [
        r("İlişkili Taraflardan Diğer Alacaklar", "403.185.000|389.345.000|420.115.000|491.732.000"),
        r("İlişkili Olmayan Taraflardan Diğer Alacaklar", "874.271.000|965.916.000|707.609.000|639.816.000"),
      ]),
      r("Türev Araçlar", "60.201.000|288.109.000|394.639.000|214.464.000"),
      r("Stoklar", "24.298.270.000|34.146.855.000|30.663.586.000|37.101.248.000"),
      r("Peşin Ödenmiş Giderler", "9.606.308.000|10.680.067.000|9.399.323.000|10.368.915.000", [
        r("İlişkili Taraflara Peşin Ödenmiş Giderler", "0|0|0|0"),
        r(
          "İlişkili Olmayan Taraflara Peşin Ödenmiş Giderler",
          "9.606.308.000|10.680.067.000|9.399.323.000|10.368.915.000"
        ),
      ]),
      r("Cari Dönem Vergisiyle İlgili Varlıklar", "1.080.524.000|1.835.209.000|1.754.953.000|1.132.337.000"),
      r("Diğer Dönen Varlıklar", "3.314.521.000|4.200.026.000|2.369.265.000|2.759.729.000", [
        r("İlişkili Taraflardan Diğer Dönen Varlıklar", "360.000.000|282.619.000|120.002.000|0"),
        r(
          "İlişkili Olmayan Taraflardan Diğer Dönen Varlıklar",
          "2.954.521.000|3.917.407.000|2.249.263.000|2.759.729.000"
        ),
      ]),
      r("Ara Toplam", "121.156.039.000|128.501.454.000|118.820.620.000|149.313.957.000"),
      r("Toplam Dönen Varlıklar", "121.156.039.000|128.501.454.000|118.820.620.000|149.313.957.000"),
    ]),
    r("Duran Varlıklar", "291.280.315.000|358.520.219.000|326.821.136.000|346.485.618.000", [
      r("Finansal Yatırımlar", "52.923.421.000|64.333.235.000|56.609.112.000|59.387.559.000"),
      r("Ticari Alacaklar", "2.083.000|1.322.000|0|347.000", [
        r("İlişkili Olmayan Taraflardan Ticari Alacaklar", "2.083.000|1.322.000|0|347.000"),
      ]),
      r("Diğer Alacaklar", "520.850.000|589.225.000|440.358.000|427.305.000", [
        r("İlişkili Taraflardan Diğer Alacaklar", "303.376.000|316.822.000|195.832.000|171.191.000"),
        r("İlişkili Olmayan Taraflardan Diğer Alacaklar", "217.474.000|272.403.000|244.526.000|256.114.000"),
      ]),
      r("Türev Araçlar", "74.034.000|0|93.949.000|84.582.000"),
      r("Özkaynak Yöntemiyle Değerlenen Yatırımlar", "20.874.000|25.684.000|22.646.000|22.915.000"),
      r("Maddi Olmayan Duran Varlıklar", "128.645.756.000|160.257.231.000|147.722.565.000|157.337.467.000", [
        r("Şerefiye", "9.293.837.000|11.467.371.000|10.308.505.000|10.915.071.000"),
        r("Diğer Maddi Olmayan Duran Varlıklar", "119.351.919.000|148.789.860.000|137.414.060.000|146.422.396.000"),
      ]),
      r("Kullanım Hakkı Varlıkları", "4.271.826.000|5.866.340.000|5.530.384.000|5.700.201.000"),
      r("Maddi Duran Varlıklar", "87.651.165.000|108.764.660.000|97.907.554.000|105.177.568.000"),
      r("Peşin Ödenmiş Giderler", "5.469.776.000|5.570.511.000|6.222.718.000|6.126.721.000"),
      r("Ertelenmiş Vergi Varlığı", "11.699.566.000|13.067.341.000|12.265.274.000|12.182.413.000"),
      r("Toplam Duran Varlıklar", "291.280.315.000|358.520.219.000|326.821.136.000|346.485.618.000"),
      r("Diğer Duran Varlıklar", "964.000|44.670.000|6.576.000|38.540.000"),
    ]),
    r("Toplam Varlıklar", "412.436.354.000|487.021.673.000|445.641.756.000|495.799.575.000"),
  ]),
  r("Kaynaklar", NONE, [
    r("Kısa Vadeli Yükümlülükler", "115.470.359.000|124.512.682.000|115.686.489.000|144.975.815.000", [
      r("Kısa Vadeli Borçlanmalar", "30.711.476.000|30.726.109.000|25.107.600.000|32.195.085.000", [
        r(
          "İlişkili Olmayan Taraflardan Kısa Vadeli Borçlanmalar",
          "30.711.476.000|30.726.109.000|25.107.600.000|32.195.085.000",
          [
            r("Banka Kredileri", "20.144.888.000|18.014.319.000|17.568.593.000|25.427.354.000"),
            r("Kiralama İşlemlerinden Borçlar", "0|0|-|0"),
            r("İhraç Edilmiş Borçlanma Araçları", "10.566.588.000|12.711.790.000|7.539.007.000|6.767.731.000"),
          ]
        ),
      ]),
      r(
        "Uzun Vadeli Borçlanmaların Kısa Vadeli Kısımları",
        "13.016.287.000|11.623.275.000|11.122.844.000|11.561.181.000",
        [
          r(
            "İlişkili Olmayan Taraflardan Uzun Vadeli Borçlanmaların Kısa Vadeli Kısımları",
            "13.016.287.000|11.623.275.000|11.122.844.000|11.561.181.000",
            [
              r("Banka Kredileri", "6.118.075.000|8.564.850.000|7.218.986.000|6.808.497.000"),
              r("Kiralama İşlemlerinden Borçlar", "1.179.905.000|1.572.777.000|1.107.155.000|1.358.773.000"),
              r("İhraç Edilmiş Borçlanma Araçları", "5.718.307.000|1.485.648.000|2.796.703.000|3.393.911.000"),
            ]
          ),
        ]
      ),
      r("Diğer Finansal Yükümlülükler", "0|0|-|0"),
      r("Ticari Borçlar", "44.032.275.000|49.067.747.000|49.014.149.000|63.004.572.000", [
        r("İlişkili Taraflara Ticari Borçlar", "1.113.882.000|1.283.865.000|978.287.000|1.096.455.000"),
        r("İlişkili Olmayan Taraflara Ticari Borçlar", "42.918.393.000|47.783.882.000|48.035.862.000|61.908.117.000"),
      ]),
      r("Çalışanlara Sağlanan Faydalar Kapsamında Borçlar", "1.045.143.000|1.716.595.000|1.820.508.000|1.429.879.000"),
      r("Diğer Borçlar", "20.923.196.000|25.993.726.000|22.486.394.000|29.809.574.000", [
        r("İlişkili Taraflara Diğer Borçlar", "4.231.405.000|5.143.551.000|4.525.954.000|4.748.051.000"),
        r("İlişkili Olmayan Taraflara Diğer Borçlar", "16.691.791.000|20.850.175.000|17.960.440.000|25.061.523.000"),
      ]),
      r("Türev Araçlar", "403.763.000|360.847.000|190.863.000|806.094.000"),
      r(
        "Ertelenmiş Gelirler (Müşteri Sözleşmelerinden Doğan Yükümlülüklerin Dışında Kalanlar)",
        "1.122.493.000|1.379.628.000|786.834.000|790.747.000"
      ),
      r("Dönem Karı Vergi Yükümlülüğü", "2.126.955.000|1.080.387.000|2.473.217.000|2.159.559.000"),
      r("Kısa Vadeli Karşılıklar", "1.927.862.000|2.151.779.000|2.145.299.000|2.554.313.000", [
        r(
          "Çalışanlara Sağlanan Faydalara İlişkin Kısa Vadeli Karşılıklar",
          "1.658.885.000|985.099.000|1.293.531.000|1.897.889.000"
        ),
        r("Diğer Kısa Vadeli Karşılıklar", "268.977.000|1.166.680.000|851.768.000|656.424.000"),
      ]),
      r("Diğer Kısa Vadeli Yükümlülükler", "160.909.000|412.589.000|538.781.000|664.811.000"),
      r("Ara Toplam", "115.470.359.000|124.512.682.000|115.686.489.000|144.975.815.000"),
    ]),
  ]),
];

/** Sermaye artırımları ve temettüler (Bedelli / Bedelsiz / Temettü) */
export const capitalEvents = {
  columns: ["Tarih", "Bedelli", "Bedelsiz", "Temettü"],
  rows: [
    ["05.10.26", "0,00", "0,00", "16,98"],
    ["13.05.26", "0,00", "0,00", "16,98"],
    ["26.06.25", "0,00", "900,00", "0,00"],
    ["27.05.25", "0,00", "0,00", "127,40"],
    ["28.05.24", "0,00", "0,00", "235,00"],
    ["18.09.23", "0,00", "0,00", "1,01"],
    ["23.05.23", "0,00", "0,00", "106,57"],
    ["20.05.22", "0,00", "0,00", "185,45"],
    ["28.05.21", "0,00", "0,00", "193,48"],
    ["14.07.20", "0,00", "0,00", "177,40"],
  ],
};
