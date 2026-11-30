/* yıldız ekleyerek kod satırları(2 den 4 e kadar olan yerler) yorum satırlarına dönüştürülüp hata düzeltilmiştir.
 * Uygulama genelinde kullanılan ana renk paleti.
 * Markalama, yüzey, metin, sınır ve durum renklerini içerir.
 */
export const COLORS = {
  primary: '#0F4C81',   /** Ana marka rengi (butonlar, başlıklar, aktif öğeler) */
  secondary: '#1B9AAA',  /** İkincil vurgu rengi */
  background: '#F4F7FA',  /** Uygulama arka plan rengi */
  surface: '#FFFFFF', /** Kart, modal ve bileşen yüzey rengi */
  textPrimary: '#1A202C', /** Birincil metin rengi (yüksek kontrastlı ana içerik) */
  textSecondary: '#5A6772', /** İkincil metin rengi (alt başlıklar, etiketler, açıklamalar) */ 
  border: '#DCE3EA', /** Kenarlık ve ayırıcı çizgi rengi */
  success: '#1E8E5A', /** Başarılı işlem ve onay durum rengi */
  danger: '#C92A2A', /** Hata, silme ve kritik uyarı rengi */
  warning: '#D97706', /** Dikkat ve orta seviye uyarı rengi */
} as const;

/**
 * Tipografi boyut ölçeği (piksel cinsinden).
 */
export const FONT_SIZES = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 22,
  xxl: 28,
} as const;

/**
 * Boşluk ve yerleşim ölçeği (padding, margin, gap için piksel değerleri).
 */
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

/**
 * Köşe yuvarlatma yarıçap ölçeği (piksel cinsinden).
 */
export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  /** Tam yuvarlak / hap (pill) görünüm için */
  full: 999,
} as const;

/**
 * Tüm tasarım belirteçlerini (design tokens) tek noktada toplayan ana tema nesnesi.
 */
export const THEME = {
  colors: COLORS,
  fontSizes: FONT_SIZES,
  spacing: SPACING,
  radius: RADIUS,
} as const;