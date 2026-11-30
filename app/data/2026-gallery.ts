/** 当日の写真 1 枚分。画像ファイルは public/2026/gallery/ に置く */
export type GalleryPhoto2026 = {
  /** /2026/gallery/ 以下のパス */
  src: string
  width: number
  height: number
  alt: { ja: string; en: string }
  credit?: string
}

/** /2026/gallery に並べる写真。空のあいだは「準備中」を出し、検索エンジンに載せない */
export const GALLERY_2026: GalleryPhoto2026[] = []
