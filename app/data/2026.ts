/**
 * Nostrasia 2026 のイベント情報。
 *
 * 未定の値は null にしておき、画面側で「調整中」「未定」「TBA」を出す。
 * 決まったらこのファイルだけを書き換える（画面側のコードは触らなくてよい）。
 * 推測で値を埋めないこと。
 *
 * 値を入れたら、public/locales/2026/{ja,en}/common.json の FAQ などに書いてある
 * 「調整中です」「決まり次第お知らせします」系の文言も合わせて見直すこと。
 */

export type Localized = { ja: string; en: string }

export type Venue = {
  name: Localized
  /** 旧称。会場名に併記する */
  formerName?: Localized
  address: Localized
  /** Google マップ等の URL */
  mapUrl: string
  /** 埋め込み地図（iframe）の URL。言語は表示側で hl を足す */
  embedUrl?: string
}

export type Speaker = {
  name: string
  /** 肩書き・所属など */
  title?: Localized
  /** 登壇タイトル。名前の下に出す */
  talk?: Localized
  /** 'lt' は LT 枠（5 分）。登壇枠とは分けて並べる */
  kind?: 'talk' | 'lt'
  /** njump.me 等のプロフィール URL */
  profileUrl?: string
  /** /2026/speakers/ 以下に置いた画像のパス */
  image?: string
}

export type Sponsor = {
  name: string
  /** リンク先。無ければ npub のプロフィール、それも無ければリンクにしない */
  url?: string
  /** /2026/sponsors/ 以下に置いたロゴのパス。無ければ名前を文字で出す */
  logo?: string
  /** /2026/sponsors/ 以下に置いた正方形のアイコン。logo が無いとき丸くして名前の上に出す */
  icon?: string
  /** npub1... url が無いとき https://njump.me/<npub> にリンクする */
  npub?: string
  /** 協賛してもらったもの（会場、フード・ドリンクなど）。名前の下に小さく出す */
  support?: Localized[]
}

export type Seller = {
  /** 'planned' は出店予定（確定前）。札を出す */
  status: 'confirmed' | 'planned'
  /** 出店名。無ければ出店者の名前を看板に出す */
  shop?: string
  /** 出店者の名前。無ければ出さない */
  name?: string
  /** npub1... 表示は https://njump.me/<npub> */
  npub?: string
  /** 出すもの。1 品目 1 つ */
  items: Localized[]
  /** ひとこと。空行（\n\n）で段落を分け、[文字](URL) でリンクにできる */
  message: Localized
  payment: ('lightning' | 'cash')[]
  /** Nostr 以外のリンク */
  links?: { label: string; url: string }[]
  /** /2026/market/ 以下に置いた画像。比率のまま切らずに出す */
  images?: { src: string; alt: Localized }[]
}

export type Session = {
  start: string // 'HH:MM'
  end: string // 'HH:MM'
  /** 折ってよい所は `\u200b`、離したくない空白は `\u00a0` */
  title: Localized
  /** 登壇枠の種類。あると枠名（メインセッション N / LT N）を見出しにし、title はトークタイトルとして下に出す */
  kind?: 'main' | 'lt'
  /** all = 会場全体 */
  place: 'all' | 'main' | 'lounge1' | 'lounge3'
  /** 場所チップを出さない（開場など、場所を示す必要がない枠） */
  noPlace?: boolean
  /** place のほかに同時に使う場所（場所チップを並べて出す） */
  alsoAt?: Exclude<Session['place'], 'all'>[]
  /** 担当（events lab の Speaker） */
  speaker?: string
  /** ひとこと（events lab の説明）。タイトルの下に小さく出す */
  note?: Localized
}

export type Staff = {
  name: string
  /** 役割。未確定のあいだは省略 */
  role?: Localized
  /** npub1... 表示は https://njump.me/<npub> */
  npub?: string
  /** X のハンドル（@ なし）。表示は https://x.com/<x> */
  x?: string
  /** /2026/staff/ 以下に置いた正方形画像のパス。無ければ仮アバター */
  image?: string
}

export const EVENT_2026 = {
  /** 開催日 'YYYY-MM-DD'。未定は null → 「2026.??.??」 */
  date: '2026-11-29' as string | null,
  /** 開始・終了・開場時刻 'HH:MM'。未定は null → 「--:--」 */
  startTime: '13:00' as string | null,
  endTime: '20:00' as string | null,
  doorsOpen: null as string | null,
  /** 会場。未定は null → 「会場 調整中」 */
  venue: {
    name: { ja: 'GOX Tokyo', en: 'GOX Tokyo' },
    formerName: {
      ja: '旧: Crypto Lounge GOX',
      en: 'formerly Crypto Lounge GOX',
    },
    // 住所と地図は 2025 年版と同じ会場のもの。2026 年も同じ住所・フロア（確認済み）
    address: {
      ja: '〒160-0021 東京都新宿区歌舞伎町2丁目19-15 てなむタウンビル 6F',
      en: '6F Tenam Town Building, 2-19-15 Kabukicho, Shinjuku-ku, Tokyo 160-0021',
    },
    mapUrl: 'https://maps.app.goo.gl/6Ux4pcr7VozUYfQc6',
    // 「Crypto Lounge GOX 東京都新宿区歌舞伎町2-19-15」で検索した地図
    embedUrl:
      'https://maps.google.com/maps?q=Crypto%20Lounge%20GOX%20%E6%9D%B1%E4%BA%AC%E9%83%BD%E6%96%B0%E5%AE%BF%E5%8C%BA%E6%AD%8C%E8%88%9E%E4%BC%8E%E7%94%BA2-19-15&output=embed',
  } as Venue | null,
  /** 参加費の表記。未定は null → 「未定」 */
  fee: { ja: '無料', en: 'Free' } as Localized | null,
  /** 参加費に添える注記。無ければ null */
  feeNote: {
    ja: 'ソフトドリンク・アルコール飲み放題つき',
    en: 'Unlimited soft drinks and alcohol',
  } as Localized | null,
  /**
   * 参加には事前エントリーが必要か。true なら開催概要・参加ボタンのそばに「事前エントリーが必要です」を出す。
   * エントリーの受付先（registrationUrl）が決まるまでは「受付開始は決まり次第お知らせします」を添える。
   */
  entryRequired: true,
  /**
   * 参加登録先（events lab のイベントページ。サイト公開時にはイベントも公開される）。
   * 未定は null → ボタンは「受付は調整中」を添えてページ内の開催概要へ
   */
  registrationUrl: 'https://events.kojira.io/e/2bab2e62' as string | null,
  /** ハッシュタグ */
  hashtag: 'nostrasia2026',
  /**
   * ヒーロー背面に重ねる生成動画。未作成のあいだは null（video 要素を出さない）。
   * 置くときは public/2026/ 以下に置き、パスを書く。
   */
  heroVideo: null as null | { webm?: string; mp4?: string; poster?: string },
}

/** 2026 年に開催が決まっている企画。開催概要の「決まっている企画」に並べる */
export const PROGRAMS_2026: {
  id: string
  title: Localized
  desc: Localized
  /** 詳細の記事など。# で始まればページ内へ */
  url: string
  linkLabel: Localized
}[] = [
  {
    id: 'fleaMarket',
    title: { ja: 'フリーマーケット', en: 'Flea market' },
    desc: {
      ja: '出店者がつくったグッズや本、コーヒーが並びます。',
      en: 'Goods, zines and coffee made by the sellers.',
    },
    url: '#market',
    linkLabel: {
      ja: '出店を見る →',
      en: 'See the stalls →',
    },
  },
]

/** events lab（EVENT_2026.registrationUrl）のタイムテーブルを写したもの。時刻は JST */
export const TIMETABLE_2026: Session[] = [
  {
    start: '12:30',
    end: '13:00',
    title: { ja: '開場', en: 'Doors open' },
    place: 'all',
    noPlace: true,
  },
  {
    start: '13:00',
    end: '13:05',
    title: { ja: '開始あいさつ', en: 'Opening remarks' },
    place: 'all',
    speaker: 'kojira',
  },
  {
    start: '13:05',
    end: '13:15',
    title: { ja: 'Nostrの可能性', en: 'The Potential of Nostr' },
    place: 'all',
    speaker: 'kojira',
    kind: 'main',
  },
  {
    start: '13:15',
    end: '13:25',
    title: {
      ja: 'AI時代のNostrアプリの作り方',
      en: 'Building Nostr Apps in the AI Era',
    },
    place: 'all',
    speaker: 'Shino3',
    kind: 'main',
  },
  {
    start: '13:25',
    end: '13:30',
    title: { ja: 'フリーマーケットの紹介', en: 'Flea market intro' },
    place: 'all',
    speaker: 'ロクヨウ',
  },
  {
    start: '13:30',
    end: '13:45',
    title: {
      ja: 'MY FAVORITE NOSTR CLIENTS 2026',
      en: 'MY FAVORITE NOSTR CLIENTS 2026',
    },
    place: 'all',
    speaker: 'kohei',
    kind: 'main',
  },
  {
    start: '13:30',
    end: '18:00',
    title: { ja: 'フリーマーケット', en: 'Flea market' },
    place: 'lounge3',
    speaker: 'ロクヨウ',
  },
  {
    start: '13:45',
    end: '13:55',
    title: {
      ja: 'Nostrで動くオープンソースのメッセージアプリ',
      en: 'An Open-Source Messaging App on Nostr',
    },
    place: 'all',
    speaker: 'Tegami',
    kind: 'main',
  },
  {
    start: '14:00',
    end: '18:00',
    title: {
      ja: '交流スペース・\u200bボードゲーム',
      en: 'Hangout & board games',
    },
    place: 'main',
    alsoAt: ['lounge1'],
  },
  {
    start: '15:00',
    end: '15:10',
    title: {
      ja: 'じゃんけん\u200bzap\u200bタイム 1',
      en: 'Rock-paper-scissors zap time 1',
    },
    place: 'all',
    speaker: 'たゃ',
    note: {
      ja: 'じゃんけんで勝ち残った人に zap！',
      en: 'The last one standing gets zapped!',
    },
  },
  {
    start: '16:00',
    end: '16:05',
    title: {
      ja: '高機能Nostrクライアントと最適化とAIの話',
      en: 'Feature-Rich Nostr Clients, Optimization and AI',
    },
    place: 'main',
    speaker: 'lkjsxc',
    kind: 'lt',
  },
  {
    start: '16:05',
    end: '16:10',
    title: { ja: 'Nostrを小さくしよう', en: "Let's Make Nostr Smaller" },
    place: 'main',
    speaker: 'あいもの',
    kind: 'lt',
  },
  {
    start: '17:00',
    end: '17:10',
    title: {
      ja: 'じゃんけん\u200bzap\u200bタイム 2',
      en: 'Rock-paper-scissors zap time 2',
    },
    place: 'all',
  },
  {
    start: '18:00',
    end: '19:00',
    title: { ja: 'マジックショー', en: 'Magic show' },
    place: 'all',
  },
  {
    start: '19:00',
    end: '20:00',
    title: { ja: '交流タイム', en: 'Hangout time' },
    place: 'main',
  },
  {
    start: '19:30',
    end: '19:40',
    title: {
      ja: '出会いランキング グッズプレゼント',
      en: 'Meetup ranking giveaway',
    },
    place: 'all',
    note: {
      ja: 'events lab の出会い機能で出会った人数が多い人に、グッズを進呈します。',
      en: 'Goods for the people who met the most others with the events lab meetup feature.',
    },
  },
  {
    start: '19:55',
    end: '20:00',
    title: { ja: '締めのあいさつ', en: 'Closing remarks' },
    place: 'all',
    speaker: 'kojira',
  },
]

/** フリーマーケットの出店者（出店募集フォームの回答から）。空のあいだはセクションを出さない */
export const FLEA_MARKET_2026: Seller[] = [
  {
    status: 'confirmed',
    shop: 'ものや',
    npub: 'npub1sjcvg64knxkrt6ev52rywzu9uzqakgy8ehhk8yezxmpewsthst6sw3jqcw',
    items: [
      { ja: 'ステッカー', en: 'Stickers' },
      { ja: 'キーホルダー', en: 'Key chains' },
      { ja: 'アクキー', en: 'Acrylic key chains' },
      { ja: 'マグネット', en: 'Magnets' },
      { ja: 'シール', en: 'Seals' },
    ],
    message: {
      ja: 'ステッカーとキーホルダーとお品書きを頑張って作りました。\n\n当日は、ものグッズに加えて、[ロクヨウ](https://lokuyow.github.io/)グッズと、[けだまメイズ](https://open.spotify.com/show/0yTcypvuUHOiR1kJa7ihvW)のステッカーも販売します。\n\nよろしくお願いします！',
      en: 'We worked hard on the stickers, the key chains and our menu.\n\nOn the day we will also sell [Lokuyow](https://lokuyow.github.io/) goods and [Kedama Maze](https://open.spotify.com/show/0yTcypvuUHOiR1kJa7ihvW) stickers, along with our Mono goods.\n\nSee you there!',
    },
    payment: ['lightning', 'cash'],
    images: [
      {
        src: '/2026/market/monoya-menu-2.webp',
        alt: {
          ja: 'ものやのおしながき。お手製反射ステッカー 500 円（限定 3 枚）、お手製キーホルダー 300 円',
          en: 'Monoya menu: handmade reflective stickers ¥500 (3 only), handmade key chains ¥300',
        },
      },
      {
        src: '/2026/market/monoya-kedama-sticker.webp',
        alt: {
          ja: 'けだまメイズステッカー。1 枚 100 円',
          en: 'Kedama Maze stickers, ¥100 each',
        },
      },
      {
        src: '/2026/market/monoya-lokuyow-goods.webp',
        alt: {
          ja: 'ロクヨウのグッズ。Nostrasia 2026 アクリルキーホルダー 300 円、キーホルダー・マグネット各 100 円、ステッカー 100 円、シール 50 円。sats 払いは時価',
          en: 'Lokuyow goods: Nostrasia 2026 acrylic key chain ¥300, key chains and magnets ¥100 each, stickers ¥100, seals ¥50. Sats prices at the current rate',
        },
      },
    ],
  },
  {
    status: 'confirmed',
    shop: '四谷ラボ',
    name: 'しのさん',
    npub: 'npub1l60d6h2uvdwa9yq0r7r2suhgrnsadcst6nsx2j03xwhxhu2cjyascejxe5',
    items: [{ ja: 'Nostr 関連の技術同人誌', en: 'Nostr tech zines' }],
    message: {
      ja: '早いものでもう 4 年、技術書典で販売してきた Nostr に関連する同人誌を販売します！',
      en: 'Four years of Nostr tech zines we have sold at Gijutsushoten.',
    },
    payment: ['lightning', 'cash'],
    images: [
      {
        src: '/2026/market/yotsuya-lab-books.webp',
        alt: {
          ja: '技術書典 14〜20 で出した Nostr・分散型 SNS の同人誌 7 冊の表紙。紙＋電子と電子のみが会場限定特価、Sats 払いと現金に対応',
          en: 'Covers of our 7 Nostr and decentralized social zines from Gijutsushoten 14–20. Paper + e-book and e-book only at special event prices; sats and cash accepted',
        },
      },
    ],
  },
  {
    status: 'confirmed',
    shop: 'RIRAY COFFEE',
    name: '小牧りら',
    npub: 'npub1tuqsl6l8xzly95vv80um7wsnt7gxy8w9wgt4khp4wyv4xwhfw44slm93e9',
    items: [
      { ja: 'ハンドドリップコーヒー', en: 'Hand-drip coffee' },
      { ja: 'ドリップバッグ', en: 'Drip bags' },
    ],
    message: {
      ja: 'エルサルバドルコーヒーで BTC を盛り上げよう！',
      en: 'Cheer on BTC with El Salvador coffee!',
    },
    payment: ['lightning', 'cash'],
    images: [
      {
        src: '/2026/market/riray-coffee.webp',
        alt: {
          ja: 'RIRAY COFFEE のロゴ。稲妻マーク入りのドリッパーと「NOSTRASIA 2026 POP UP」の文字',
          en: 'RIRAY COFFEE logo: a dripper with a lightning bolt and the words "NOSTRASIA 2026 POP UP"',
        },
      },
    ],
  },
  {
    status: 'confirmed',
    name: 'koyy_ya（コイイ_ヤ）',
    npub: 'npub178takzd7kyxec2drcnjczxhvkpx2yry0dvraaj7ydf3xv0m4wqpspgnjhp',
    items: [{ ja: 'PVC リストバンド', en: 'PVC wristbands' }],
    message: {
      ja: 'Nostrasia 2026 の公式ロゴを使った PVC リストバンドです。10 個限定、1 個 300 円。',
      en: 'PVC wristbands with the official Nostrasia 2026 logo. 10 only, ¥300 each.',
    },
    payment: ['lightning', 'cash'],
    images: [
      {
        src: '/2026/market/koyy-ya-wristband.webp',
        alt: {
          ja: 'Nostrasia 2026 ロゴ入りの PVC リストバンド。限定 10 個、現金 300 円',
          en: 'PVC wristbands with the Nostrasia 2026 logo. 10 only, ¥300 in cash',
        },
      },
    ],
  },
  {
    status: 'confirmed',
    name: 'しおん',
    npub: 'npub1pjd3a8l0wmygkclcvezacvamwamlqfv7cs0xwjmp7n7920mdkrsq9hpeqp',
    items: [
      { ja: '写真集（Photozine）', en: 'Photozine' },
      { ja: 'カレンダー', en: 'Calendar' },
      { ja: 'シール', en: 'Stickers' },
    ],
    message: {
      ja: '趣味で写真を撮っています。せっかくなのでモノとして残せたらと思い、今回グッズを作ってみました。',
      en: 'I take photos as a hobby, and made goods so they can stay with you as things.',
    },
    payment: ['lightning', 'cash'],
    links: [
      { label: 'Instagram', url: 'https://instagram.com/shi_on_72' },
      { label: 'potofu', url: 'https://potofu.me/shion72' },
    ],
  },
]

/** 登壇者。未発表のあいだは空配列 → 「Speaker TBA」のカードを placeholderCount 枚出す */
export const SPEAKERS_2026: Speaker[] = [
  {
    name: 'kojira',
    talk: { ja: 'Nostrの可能性', en: 'The Potential of Nostr' },
    profileUrl:
      'https://njump.me/npub1k0jrarx8um0lyw3nmysn50539ky4k8p7gfgzgrsvn8d7lccx3d0s38dczd',
    image: '/2026/speakers/kojira.webp',
  },
  {
    name: 'Shino3',
    talk: {
      ja: 'AI時代のNostrアプリの作り方',
      en: 'Building Nostr Apps in the AI Era',
    },
    profileUrl:
      'https://njump.me/npub1l60d6h2uvdwa9yq0r7r2suhgrnsadcst6nsx2j03xwhxhu2cjyascejxe5',
    image: '/2026/speakers/shino3.webp',
  },
  {
    name: 'kohei',
    talk: {
      ja: 'MY FAVORITE NOSTR CLIENTS 2026',
      en: 'MY FAVORITE NOSTR CLIENTS 2026',
    },
    profileUrl:
      'https://njump.me/npub16lrdq99ng2q4hg5ufre5f8j0qpealp8544vq4ctn2wqyrf4tk6uqn8mfeq',
    image: '/2026/speakers/kohei.webp',
  },
  {
    name: 'Tegami',
    talk: {
      ja: 'Nostrで動くオープンソースのメッセージアプリ',
      en: 'An Open-Source Messaging App on Nostr',
    },
    profileUrl:
      'https://njump.me/npub1zptpqkxhr98glpt4rqv9945f3hd3q82wghaqth4gwqtmzmtjutsse5a98k',
    image: '/2026/speakers/tegami.webp',
  },
  // LT 枠（5 分）。タイムテーブルの順
  {
    kind: 'lt',
    name: 'lkjsxc',
    talk: {
      ja: '高機能Nostrクライアントと最適化とAIの話',
      en: 'Feature-Rich Nostr Clients, Optimization and AI',
    },
    profileUrl:
      'https://njump.me/npub1qs9t6gqqltrd36vkdycxfmdcn4vwzvklu4fa990rdhlc985jevuqpgmk4m',
    image: '/2026/speakers/lkjsxc.webp',
  },
  {
    kind: 'lt',
    name: 'あいもの',
    talk: { ja: 'Nostrを小さくしよう', en: "Let's Make Nostr Smaller" },
    profileUrl:
      'https://njump.me/npub1m0n0eyetgrflxghneeckkv95ukrn0fdpzyysscy4vha3gm64739qxn23sk',
    image: '/2026/speakers/aimono.webp',
  },
]
export const SPEAKER_PLACEHOLDER_COUNT = 6

/** スポンサー。tier は分けず、この順に並べる */
export const SPONSORS_2026: Sponsor[] = [
  {
    name: '全力機械株式会社',
    url: 'https://www.zenryokukikai.com/',
    logo: '/2026/sponsors/zenryoku-kikai.webp',
    support: [
      { ja: '会場', en: 'Venue' },
      { ja: 'フード・ドリンク', en: 'Food & Drinks' },
    ],
  },
  {
    name: 'Shino3',
    icon: '/2026/sponsors/shino3.webp',
    npub: 'npub1l60d6h2uvdwa9yq0r7r2suhgrnsadcst6nsx2j03xwhxhu2cjyascejxe5',
  },
  {
    name: 'kojira',
    icon: '/2026/sponsors/kojira.webp',
    npub: 'npub1k0jrarx8um0lyw3nmysn50539ky4k8p7gfgzgrsvn8d7lccx3d0s38dczd',
  },
  {
    name: 'murachue',
    icon: '/2026/sponsors/murachue.webp',
    npub: 'npub1amhc78pnl6lva0y0uz4ten6zv6zl2cy9a6x7zr47jgq24zhr774sym0hf9',
  },
]

/** 運営スタッフ。空のあいだはセクションを出さない。
 * TODO: UI 確認用のサンプル。本人確認（表記・npub・X・写真）が済んだら差し替える */
export const STAFF_2026: Staff[] = [
  {
    name: 'kojira',
    role: { ja: '役割（仮）', en: 'Role (TBD)' },
    npub: 'npub1k0jrarx8um0lyw3nmysn50539ky4k8p7gfgzgrsvn8d7lccx3d0s38dczd',
    x: 'kojira',
  },
  {
    name: 'Shino3',
    npub: 'npub1l60d6h2uvdwa9yq0r7r2suhgrnsadcst6nsx2j03xwhxhu2cjyascejxe5',
    x: 'SHINOHARATTT',
  },
]

/** 過去回。/2024 と /2025 はこのアプリ内のアーカイブ（年ごとに locale が違うので必ず全ページ遷移で開く） */
export const ARCHIVES = [
  {
    year: 2023,
    href: 'https://nostr.world/nostrasia/index.html',
    external: true,
  },
  { year: 2024, href: '/2024', external: false },
  { year: 2025, href: '/2025', external: false },
] as const

/** 公式アカウント（2025 年版と同じ） */
export const SNS = [
  {
    id: 'nostr',
    label: 'Nostr',
    url: 'https://njump.me/nprofile1qqs82r4f0jrrxcrwg0amxvy53yvzpzcsma7apj0uqvhkl8x28n4ddnspzpmhxue69uhkummnw3ezumt0d5hszrnhwden5te0dehhxtnvdakz7qgawaehxw309ahx7um5wghxy6t5vdhkjmn9wgh8xmmrd9skctclpm2nx',
  },
  { id: 'x', label: 'X @nostrasia', url: 'https://x.com/nostrasia' },
  {
    id: 'bluesky',
    label: 'Bluesky nostrasia.com',
    url: 'https://bsky.app/profile/nostrasia.com',
  },
  { id: 'note', label: 'note nostrasia', url: 'https://note.com/nostrasia' },
] as const

/** 表示用ヘルパー: 'YYYY-MM-DD' → 'YYYY.MM.DD'、未定は '2026.??.??' */
export const formatDate2026 = (date: string | null) =>
  date ? date.replaceAll('-', '.') : '2026.??.??'

/** 表示用ヘルパー: 'HH:MM'、未定は '--:--' */
export const formatTime = (time: string | null) => time ?? '--:--'

/** 開始〜終了（例 13:00–20:00）。どちらかが未定なら null */
export const timeRange2026 = () =>
  EVENT_2026.startTime && EVENT_2026.endTime
    ? `${EVENT_2026.startTime}–${EVENT_2026.endTime}`
    : null

/** 表示用ヘルパー: 'YYYY-MM-DD' の曜日。タイムゾーンに左右されないよう UTC で計算する。未定は null */
export const weekday2026 = (date: string | null, lang: 'ja' | 'en') => {
  if (!date) return null
  const [y, m, d] = date.split('-').map(Number)
  const w = new Date(Date.UTC(y, m - 1, d)).getUTCDay()
  return lang === 'ja'
    ? ['日', '月', '火', '水', '木', '金', '土'][w]
    : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][w]
}
