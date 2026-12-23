(() => {
  "use strict";
  // Data is embedded at build time so the gallery also works offline.
  const ITEMS = [
    {
      id: "ec-v2-av_01_monitor_1200x500",
      file: "ec-v2/av_01_monitor_1200x500.webp",
      thumb: "ec-v2/thumb/av_01_monitor_1200x500.webp",
      category: "AV家電",
      title: "ゲーミングモニター",
      width: 1200,
      height: 500,
      series: "ec-v2",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v2-av_02_speaker_1080x1080",
      file: "ec-v2/av_02_speaker_1080x1080.webp",
      thumb: "ec-v2/thumb/av_02_speaker_1080x1080.webp",
      category: "AV家電",
      title: "ワイヤレススピーカー",
      width: 1080,
      height: 1080,
      series: "ec-v2",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v2-av_03_headphones_1200x628",
      file: "ec-v2/av_03_headphones_1200x628.webp",
      thumb: "ec-v2/thumb/av_03_headphones_1200x628.webp",
      category: "AV家電",
      title: "ワイヤレスヘッドホン",
      width: 1200,
      height: 628,
      series: "ec-v2",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v2-av_04_projector_300x250",
      file: "ec-v2/av_04_projector_300x250.webp",
      thumb: "ec-v2/thumb/av_04_projector_300x250.webp",
      category: "AV家電",
      title: "ホームプロジェクター",
      width: 300,
      height: 250,
      series: "ec-v2",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v2-av_05_earbuds_728x90",
      file: "ec-v2/av_05_earbuds_728x90.webp",
      thumb: "ec-v2/thumb/av_05_earbuds_728x90.webp",
      category: "AV家電",
      title: "完全ワイヤレスイヤホン",
      width: 728,
      height: 90,
      series: "ec-v2",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v2-av_06_tv_300x600",
      file: "ec-v2/av_06_tv_300x600.webp",
      thumb: "ec-v2/thumb/av_06_tv_300x600.webp",
      category: "AV家電",
      title: "有機ELテレビ",
      width: 300,
      height: 600,
      series: "ec-v2",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v2-care_01_toothpaste_1200x500",
      file: "ec-v2/care_01_toothpaste_1200x500.webp",
      thumb: "ec-v2/thumb/care_01_toothpaste_1200x500.webp",
      category: "医薬部外品",
      title: "薬用ハミガキ",
      width: 1200,
      height: 500,
      series: "ec-v2",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v2-care_02_soap_1080x1080",
      file: "ec-v2/care_02_soap_1080x1080.webp",
      thumb: "ec-v2/thumb/care_02_soap_1080x1080.webp",
      category: "医薬部外品",
      title: "薬用ハンドソープ",
      width: 1080,
      height: 1080,
      series: "ec-v2",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v2-care_03_uv_1200x628",
      file: "ec-v2/care_03_uv_1200x628.webp",
      thumb: "ec-v2/thumb/care_03_uv_1200x628.webp",
      category: "医薬部外品",
      title: "薬用UVケア",
      width: 1200,
      height: 628,
      series: "ec-v2",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v2-care_04_shampoo_300x250",
      file: "ec-v2/care_04_shampoo_300x250.webp",
      thumb: "ec-v2/thumb/care_04_shampoo_300x250.webp",
      category: "医薬部外品",
      title: "薬用スカルプシャンプー",
      width: 300,
      height: 250,
      series: "ec-v2",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v2-care_05_mouthwash_728x90",
      file: "ec-v2/care_05_mouthwash_728x90.webp",
      thumb: "ec-v2/thumb/care_05_mouthwash_728x90.webp",
      category: "医薬部外品",
      title: "薬用マウスウォッシュ",
      width: 728,
      height: 90,
      series: "ec-v2",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v2-care_06_lotion_300x600",
      file: "ec-v2/care_06_lotion_300x600.webp",
      thumb: "ec-v2/thumb/care_06_lotion_300x600.webp",
      category: "医薬部外品",
      title: "薬用ボディローション",
      width: 300,
      height: 600,
      series: "ec-v2",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v2-general_01_desk_1200x500",
      file: "ec-v2/general_01_desk_1200x500.webp",
      thumb: "ec-v2/thumb/general_01_desk_1200x500.webp",
      category: "一般雑貨",
      title: "デスクオーガナイザー",
      width: 1200,
      height: 500,
      series: "ec-v2",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v2-general_02_bottle_1080x1080",
      file: "ec-v2/general_02_bottle_1080x1080.webp",
      thumb: "ec-v2/thumb/general_02_bottle_1080x1080.webp",
      category: "一般雑貨",
      title: "ステンレスボトル",
      width: 1080,
      height: 1080,
      series: "ec-v2",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v2-general_03_backpack_1200x628",
      file: "ec-v2/general_03_backpack_1200x628.webp",
      thumb: "ec-v2/thumb/general_03_backpack_1200x628.webp",
      category: "一般雑貨",
      title: "ナイロンバックパック",
      width: 1200,
      height: 628,
      series: "ec-v2",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v2-general_04_cardcase_300x250",
      file: "ec-v2/general_04_cardcase_300x250.webp",
      thumb: "ec-v2/thumb/general_04_cardcase_300x250.webp",
      category: "一般雑貨",
      title: "レザーカードケース",
      width: 300,
      height: 250,
      series: "ec-v2",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v2-general_05_umbrella_728x90",
      file: "ec-v2/general_05_umbrella_728x90.webp",
      thumb: "ec-v2/thumb/general_05_umbrella_728x90.webp",
      category: "一般雑貨",
      title: "コンパクト傘",
      width: 728,
      height: 90,
      series: "ec-v2",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v2-general_06_clock_300x600",
      file: "ec-v2/general_06_clock_300x600.webp",
      thumb: "ec-v2/thumb/general_06_clock_300x600.webp",
      category: "一般雑貨",
      title: "デスククロック",
      width: 300,
      height: 600,
      series: "ec-v2",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v2-living_01_dishes_1200x500",
      file: "ec-v2/living_01_dishes_1200x500.webp",
      thumb: "ec-v2/thumb/living_01_dishes_1200x500.webp",
      category: "生活雑貨",
      title: "セラミック食器セット",
      width: 1200,
      height: 500,
      series: "ec-v2",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v2-living_02_linen_1080x1080",
      file: "ec-v2/living_02_linen_1080x1080.webp",
      thumb: "ec-v2/thumb/living_02_linen_1080x1080.webp",
      category: "生活雑貨",
      title: "リネンクッション＆スロー",
      width: 1080,
      height: 1080,
      series: "ec-v2",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v2-living_03_diffuser_1200x628",
      file: "ec-v2/living_03_diffuser_1200x628.webp",
      thumb: "ec-v2/thumb/living_03_diffuser_1200x628.webp",
      category: "生活雑貨",
      title: "リードディフューザー",
      width: 1200,
      height: 628,
      series: "ec-v2",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v2-living_04_mugs_300x250",
      file: "ec-v2/living_04_mugs_300x250.webp",
      thumb: "ec-v2/thumb/living_04_mugs_300x250.webp",
      category: "生活雑貨",
      title: "セラミックマグ",
      width: 300,
      height: 250,
      series: "ec-v2",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v2-living_05_basket_728x90",
      file: "ec-v2/living_05_basket_728x90.webp",
      thumb: "ec-v2/thumb/living_05_basket_728x90.webp",
      category: "生活雑貨",
      title: "収納バスケット",
      width: 728,
      height: 90,
      series: "ec-v2",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v2-living_06_vase_300x600",
      file: "ec-v2/living_06_vase_300x600.webp",
      thumb: "ec-v2/thumb/living_06_vase_300x600.webp",
      category: "生活雑貨",
      title: "ポーセリンフラワーベース",
      width: 300,
      height: 600,
      series: "ec-v2",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v2-white_01_washer_1200x500",
      file: "ec-v2/white_01_washer_1200x500.webp",
      thumb: "ec-v2/thumb/white_01_washer_1200x500.webp",
      category: "白物家電",
      title: "ドラム式洗濯機",
      width: 1200,
      height: 500,
      series: "ec-v2",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v2-white_02_oven_1080x1080",
      file: "ec-v2/white_02_oven_1080x1080.webp",
      thumb: "ec-v2/thumb/white_02_oven_1080x1080.webp",
      category: "白物家電",
      title: "トースターオーブン",
      width: 1080,
      height: 1080,
      series: "ec-v2",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v2-white_03_fridge_1200x628",
      file: "ec-v2/white_03_fridge_1200x628.webp",
      thumb: "ec-v2/thumb/white_03_fridge_1200x628.webp",
      category: "白物家電",
      title: "冷蔵庫",
      width: 1200,
      height: 628,
      series: "ec-v2",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v2-white_04_vacuum_300x250",
      file: "ec-v2/white_04_vacuum_300x250.webp",
      thumb: "ec-v2/thumb/white_04_vacuum_300x250.webp",
      category: "白物家電",
      title: "コードレスクリーナー",
      width: 300,
      height: 250,
      series: "ec-v2",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v2-white_05_kettle_728x90",
      file: "ec-v2/white_05_kettle_728x90.webp",
      thumb: "ec-v2/thumb/white_05_kettle_728x90.webp",
      category: "白物家電",
      title: "電気ケトル",
      width: 728,
      height: 90,
      series: "ec-v2",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v2-white_06_purifier_300x600",
      file: "ec-v2/white_06_purifier_300x600.webp",
      thumb: "ec-v2/thumb/white_06_purifier_300x600.webp",
      category: "白物家電",
      title: "空気清浄機",
      width: 300,
      height: 600,
      series: "ec-v2",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v1-av_01_headphones_1200x500",
      file: "ec-v1/av_01_headphones_1200x500.webp",
      thumb: "ec-v1/thumb/av_01_headphones_1200x500.webp",
      category: "AV家電",
      title: "ワイヤレスヘッドホン",
      width: 1200,
      height: 500,
      series: "ec-v1",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v1-av_02_speaker_1080x1080",
      file: "ec-v1/av_02_speaker_1080x1080.webp",
      thumb: "ec-v1/thumb/av_02_speaker_1080x1080.webp",
      category: "AV家電",
      title: "ポータブルスピーカー",
      width: 1080,
      height: 1080,
      series: "ec-v1",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v1-av_03_earbuds_1200x628",
      file: "ec-v1/av_03_earbuds_1200x628.webp",
      thumb: "ec-v1/thumb/av_03_earbuds_1200x628.webp",
      category: "AV家電",
      title: "完全ワイヤレスイヤホン",
      width: 1200,
      height: 628,
      series: "ec-v1",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v1-av_04_soundbar_300x250",
      file: "ec-v1/av_04_soundbar_300x250.webp",
      thumb: "ec-v1/thumb/av_04_soundbar_300x250.webp",
      category: "AV家電",
      title: "ホームサウンドバー",
      width: 300,
      height: 250,
      series: "ec-v1",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v1-av_05_projector_728x90",
      file: "ec-v1/av_05_projector_728x90.webp",
      thumb: "ec-v1/thumb/av_05_projector_728x90.webp",
      category: "AV家電",
      title: "コンパクトプロジェクター",
      width: 728,
      height: 90,
      series: "ec-v1",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v1-beauty_01_serum_1200x500",
      file: "ec-v1/beauty_01_serum_1200x500.webp",
      thumb: "ec-v1/thumb/beauty_01_serum_1200x500.webp",
      category: "化粧品",
      title: "モイストグロウセラム",
      width: 1200,
      height: 500,
      series: "ec-v1",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v1-beauty_02_lip_1080x1080",
      file: "ec-v1/beauty_02_lip_1080x1080.webp",
      thumb: "ec-v1/thumb/beauty_02_lip_1080x1080.webp",
      category: "化粧品",
      title: "ベルベットリップ",
      width: 1080,
      height: 1080,
      series: "ec-v1",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v1-beauty_03_cream_1200x628",
      file: "ec-v1/beauty_03_cream_1200x628.webp",
      thumb: "ec-v1/thumb/beauty_03_cream_1200x628.webp",
      category: "化粧品",
      title: "リッチモイストクリーム",
      width: 1200,
      height: 628,
      series: "ec-v1",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v1-beauty_04_toner_300x250",
      file: "ec-v1/beauty_04_toner_300x250.webp",
      thumb: "ec-v1/thumb/beauty_04_toner_300x250.webp",
      category: "化粧品",
      title: "ボタニカルローション",
      width: 300,
      height: 250,
      series: "ec-v1",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v1-beauty_05_palette_728x90",
      file: "ec-v1/beauty_05_palette_728x90.webp",
      thumb: "ec-v1/thumb/beauty_05_palette_728x90.webp",
      category: "化粧品",
      title: "ニュアンスアイパレット",
      width: 728,
      height: 90,
      series: "ec-v1",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v1-general_01_wallet_1200x500",
      file: "ec-v1/general_01_wallet_1200x500.webp",
      thumb: "ec-v1/thumb/general_01_wallet_1200x500.webp",
      category: "一般雑貨",
      title: "ミニレザーウォレット",
      width: 1200,
      height: 500,
      series: "ec-v1",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v1-general_02_tumbler_1080x1080",
      file: "ec-v1/general_02_tumbler_1080x1080.webp",
      thumb: "ec-v1/thumb/general_02_tumbler_1080x1080.webp",
      category: "一般雑貨",
      title: "ステンレスタンブラー",
      width: 1080,
      height: 1080,
      series: "ec-v1",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v1-general_03_sunglasses_1200x628",
      file: "ec-v1/general_03_sunglasses_1200x628.webp",
      thumb: "ec-v1/thumb/general_03_sunglasses_1200x628.webp",
      category: "一般雑貨",
      title: "クラシックサングラス",
      width: 1200,
      height: 628,
      series: "ec-v1",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v1-general_04_tote_300x250",
      file: "ec-v1/general_04_tote_300x250.webp",
      thumb: "ec-v1/thumb/general_04_tote_300x250.webp",
      category: "一般雑貨",
      title: "キャンバストート",
      width: 300,
      height: 250,
      series: "ec-v1",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v1-general_05_watch_728x90",
      file: "ec-v1/general_05_watch_728x90.webp",
      thumb: "ec-v1/thumb/general_05_watch_728x90.webp",
      category: "一般雑貨",
      title: "クラシックウォッチ",
      width: 728,
      height: 90,
      series: "ec-v1",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v1-living_01_towels_1200x500",
      file: "ec-v1/living_01_towels_1200x500.webp",
      thumb: "ec-v1/thumb/living_01_towels_1200x500.webp",
      category: "生活雑貨",
      title: "ふんわりタオルセット",
      width: 1200,
      height: 500,
      series: "ec-v1",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v1-living_02_mug_1080x1080",
      file: "ec-v1/living_02_mug_1080x1080.webp",
      thumb: "ec-v1/thumb/living_02_mug_1080x1080.webp",
      category: "生活雑貨",
      title: "セラミックマグ",
      width: 1080,
      height: 1080,
      series: "ec-v1",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v1-living_03_bedding_1200x628",
      file: "ec-v1/living_03_bedding_1200x628.webp",
      thumb: "ec-v1/thumb/living_03_bedding_1200x628.webp",
      category: "生活雑貨",
      title: "リネンベッドカバー",
      width: 1200,
      height: 628,
      series: "ec-v1",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v1-living_04_diffuser_300x250",
      file: "ec-v1/living_04_diffuser_300x250.webp",
      thumb: "ec-v1/thumb/living_04_diffuser_300x250.webp",
      category: "生活雑貨",
      title: "リードディフューザー",
      width: 300,
      height: 250,
      series: "ec-v1",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v1-living_05_storage_728x90",
      file: "ec-v1/living_05_storage_728x90.webp",
      thumb: "ec-v1/thumb/living_05_storage_728x90.webp",
      category: "生活雑貨",
      title: "スタッキング収納ボックス",
      width: 728,
      height: 90,
      series: "ec-v1",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v1-quasi_01_toothpaste_1200x500",
      file: "ec-v1/quasi_01_toothpaste_1200x500.webp",
      thumb: "ec-v1/thumb/quasi_01_toothpaste_1200x500.webp",
      category: "医薬部外品",
      title: "薬用ハミガキ",
      width: 1200,
      height: 500,
      series: "ec-v1",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v1-quasi_02_handsoap_1080x1080",
      file: "ec-v1/quasi_02_handsoap_1080x1080.webp",
      thumb: "ec-v1/thumb/quasi_02_handsoap_1080x1080.webp",
      category: "医薬部外品",
      title: "薬用ハンドソープ",
      width: 1080,
      height: 1080,
      series: "ec-v1",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v1-quasi_03_sunscreen_1200x628",
      file: "ec-v1/quasi_03_sunscreen_1200x628.webp",
      thumb: "ec-v1/thumb/quasi_03_sunscreen_1200x628.webp",
      category: "医薬部外品",
      title: "薬用UVケア",
      width: 1200,
      height: 628,
      series: "ec-v1",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v1-quasi_04_shampoo_300x250",
      file: "ec-v1/quasi_04_shampoo_300x250.webp",
      thumb: "ec-v1/thumb/quasi_04_shampoo_300x250.webp",
      category: "医薬部外品",
      title: "薬用スカルプシャンプー",
      width: 300,
      height: 250,
      series: "ec-v1",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v1-quasi_05_lotion_728x90",
      file: "ec-v1/quasi_05_lotion_728x90.webp",
      thumb: "ec-v1/thumb/quasi_05_lotion_728x90.webp",
      category: "医薬部外品",
      title: "薬用ボディローション",
      width: 728,
      height: 90,
      series: "ec-v1",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v1-whitegoods_01_purifier_1200x500",
      file: "ec-v1/whitegoods_01_purifier_1200x500.webp",
      thumb: "ec-v1/thumb/whitegoods_01_purifier_1200x500.webp",
      category: "白物家電",
      title: "空気清浄機",
      width: 1200,
      height: 500,
      series: "ec-v1",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v1-whitegoods_02_microwave_1080x1080",
      file: "ec-v1/whitegoods_02_microwave_1080x1080.webp",
      thumb: "ec-v1/thumb/whitegoods_02_microwave_1080x1080.webp",
      category: "白物家電",
      title: "コンパクト電子レンジ",
      width: 1080,
      height: 1080,
      series: "ec-v1",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v1-whitegoods_03_vacuum_1200x628",
      file: "ec-v1/whitegoods_03_vacuum_1200x628.webp",
      thumb: "ec-v1/thumb/whitegoods_03_vacuum_1200x628.webp",
      category: "白物家電",
      title: "コードレスクリーナー",
      width: 1200,
      height: 628,
      series: "ec-v1",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v1-whitegoods_04_ricecooker_300x250",
      file: "ec-v1/whitegoods_04_ricecooker_300x250.webp",
      thumb: "ec-v1/thumb/whitegoods_04_ricecooker_300x250.webp",
      category: "白物家電",
      title: "コンパクト炊飯器",
      width: 300,
      height: 250,
      series: "ec-v1",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "ec-v1-whitegoods_05_washer_728x90",
      file: "ec-v1/whitegoods_05_washer_728x90.webp",
      thumb: "ec-v1/thumb/whitegoods_05_washer_728x90.webp",
      category: "白物家電",
      title: "ドラム式洗濯機",
      width: 728,
      height: 90,
      series: "ec-v1",
      style: "",
      kind: "",
      brand: "",
      type: "商品バナー",
    },
    {
      id: "corporate-beauty_illust_head_07_1440x360",
      file: "corporate/beauty_illust_head_07_1440x360.webp",
      thumb: "corporate/thumb/beauty_illust_head_07_1440x360.webp",
      category: "美容サロン",
      title: "ヘアデザイン",
      width: 1440,
      height: 360,
      series: "corporate",
      style: "イラスト",
      kind: "事業紹介見出し",
      brand: "atelier LUNE",
      type: "事業紹介見出し",
    },
    {
      id: "corporate-beauty_illust_head_08_1440x360",
      file: "corporate/beauty_illust_head_08_1440x360.webp",
      thumb: "corporate/thumb/beauty_illust_head_08_1440x360.webp",
      category: "美容サロン",
      title: "サロンメニュー",
      width: 1440,
      height: 360,
      series: "corporate",
      style: "イラスト",
      kind: "事業紹介見出し",
      brand: "atelier LUNE",
      type: "事業紹介見出し",
    },
    {
      id: "corporate-beauty_illust_hero_05_1600x600",
      file: "corporate/beauty_illust_hero_05_1600x600.webp",
      thumb: "corporate/thumb/beauty_illust_hero_05_1600x600.webp",
      category: "美容サロン",
      title: "わたしを彩る、新しい一日。",
      width: 1600,
      height: 600,
      series: "corporate",
      style: "イラスト",
      kind: "キービジュアル",
      brand: "atelier LUNE",
      type: "キービジュアル",
    },
    {
      id: "corporate-beauty_illust_hero_06_1600x600",
      file: "corporate/beauty_illust_hero_06_1600x600.webp",
      thumb: "corporate/thumb/beauty_illust_hero_06_1600x600.webp",
      category: "美容サロン",
      title: "美しさは、日々のときめきから。",
      width: 1600,
      height: 600,
      series: "corporate",
      style: "イラスト",
      kind: "キービジュアル",
      brand: "atelier LUNE",
      type: "キービジュアル",
    },
    {
      id: "corporate-beauty_photo_head_03_1440x360",
      file: "corporate/beauty_photo_head_03_1440x360.webp",
      thumb: "corporate/thumb/beauty_photo_head_03_1440x360.webp",
      category: "美容サロン",
      title: "サロンのご紹介",
      width: 1440,
      height: 360,
      series: "corporate",
      style: "写真",
      kind: "事業紹介見出し",
      brand: "atelier LUNE",
      type: "事業紹介見出し",
    },
    {
      id: "corporate-beauty_photo_head_04_1440x360",
      file: "corporate/beauty_photo_head_04_1440x360.webp",
      thumb: "corporate/thumb/beauty_photo_head_04_1440x360.webp",
      category: "美容サロン",
      title: "美容サービス",
      width: 1440,
      height: 360,
      series: "corporate",
      style: "写真",
      kind: "事業紹介見出し",
      brand: "atelier LUNE",
      type: "事業紹介見出し",
    },
    {
      id: "corporate-beauty_photo_hero_01_1600x600",
      file: "corporate/beauty_photo_hero_01_1600x600.webp",
      thumb: "corporate/thumb/beauty_photo_hero_01_1600x600.webp",
      category: "美容サロン",
      title: "自分らしい美しさを、もっと自由に。",
      width: 1600,
      height: 600,
      series: "corporate",
      style: "写真",
      kind: "キービジュアル",
      brand: "atelier LUNE",
      type: "キービジュアル",
    },
    {
      id: "corporate-beauty_photo_hero_02_1600x600",
      file: "corporate/beauty_photo_hero_02_1600x600.webp",
      thumb: "corporate/thumb/beauty_photo_hero_02_1600x600.webp",
      category: "美容サロン",
      title: "あなたの日常に、とっておきの時間を。",
      width: 1600,
      height: 600,
      series: "corporate",
      style: "写真",
      kind: "キービジュアル",
      brand: "atelier LUNE",
      type: "キービジュアル",
    },
    {
      id: "corporate-finance_illust_head_07_1440x360",
      file: "corporate/finance_illust_head_07_1440x360.webp",
      thumb: "corporate/thumb/finance_illust_head_07_1440x360.webp",
      category: "金融・保険系",
      title: "ライフプランニング",
      width: 1440,
      height: 360,
      series: "corporate",
      style: "イラスト",
      kind: "事業紹介見出し",
      brand: "SEIRAN PARTNERS",
      type: "事業紹介見出し",
    },
    {
      id: "corporate-finance_illust_head_08_1440x360",
      file: "corporate/finance_illust_head_08_1440x360.webp",
      thumb: "corporate/thumb/finance_illust_head_08_1440x360.webp",
      category: "金融・保険系",
      title: "保障・備えのご相談",
      width: 1440,
      height: 360,
      series: "corporate",
      style: "イラスト",
      kind: "事業紹介見出し",
      brand: "SEIRAN PARTNERS",
      type: "事業紹介見出し",
    },
    {
      id: "corporate-finance_illust_hero_05_1600x600",
      file: "corporate/finance_illust_hero_05_1600x600.webp",
      thumb: "corporate/thumb/finance_illust_hero_05_1600x600.webp",
      category: "金融・保険系",
      title: "あなたの明日に、寄り添いつづける。",
      width: 1600,
      height: 600,
      series: "corporate",
      style: "イラスト",
      kind: "キービジュアル",
      brand: "SEIRAN PARTNERS",
      type: "キービジュアル",
    },
    {
      id: "corporate-finance_illust_hero_06_1600x600",
      file: "corporate/finance_illust_hero_06_1600x600.webp",
      thumb: "corporate/thumb/finance_illust_hero_06_1600x600.webp",
      category: "金融・保険系",
      title: "未来を描く、小さな一歩。",
      width: 1600,
      height: 600,
      series: "corporate",
      style: "イラスト",
      kind: "キービジュアル",
      brand: "SEIRAN PARTNERS",
      type: "キービジュアル",
    },
    {
      id: "corporate-finance_photo_head_03_1440x360",
      file: "corporate/finance_photo_head_03_1440x360.webp",
      thumb: "corporate/thumb/finance_photo_head_03_1440x360.webp",
      category: "金融・保険系",
      title: "金融サービス",
      width: 1440,
      height: 360,
      series: "corporate",
      style: "写真",
      kind: "事業紹介見出し",
      brand: "SEIRAN PARTNERS",
      type: "事業紹介見出し",
    },
    {
      id: "corporate-finance_photo_head_04_1440x360",
      file: "corporate/finance_photo_head_04_1440x360.webp",
      thumb: "corporate/thumb/finance_photo_head_04_1440x360.webp",
      category: "金融・保険系",
      title: "保険サービス",
      width: 1440,
      height: 360,
      series: "corporate",
      style: "写真",
      kind: "事業紹介見出し",
      brand: "SEIRAN PARTNERS",
      type: "事業紹介見出し",
    },
    {
      id: "corporate-finance_photo_hero_01_1600x600",
      file: "corporate/finance_photo_hero_01_1600x600.webp",
      thumb: "corporate/thumb/finance_photo_hero_01_1600x600.webp",
      category: "金融・保険系",
      title: "これからの人生に、安心という選択を。",
      width: 1600,
      height: 600,
      series: "corporate",
      style: "写真",
      kind: "キービジュアル",
      brand: "SEIRAN PARTNERS",
      type: "キービジュアル",
    },
    {
      id: "corporate-finance_photo_hero_02_1600x600",
      file: "corporate/finance_photo_hero_02_1600x600.webp",
      thumb: "corporate/thumb/finance_photo_hero_02_1600x600.webp",
      category: "金融・保険系",
      title: "未来を考える。今から、いっしょに。",
      width: 1600,
      height: 600,
      series: "corporate",
      style: "写真",
      kind: "キービジュアル",
      brand: "SEIRAN PARTNERS",
      type: "キービジュアル",
    },
    {
      id: "corporate-food_illust_head_07_1440x360",
      file: "corporate/food_illust_head_07_1440x360.webp",
      thumb: "corporate/thumb/food_illust_head_07_1440x360.webp",
      category: "飲食総合系",
      title: "商品・メニュー開発",
      width: 1440,
      height: 360,
      series: "corporate",
      style: "イラスト",
      kind: "事業紹介見出し",
      brand: "TABLE LINK",
      type: "事業紹介見出し",
    },
    {
      id: "corporate-food_illust_head_08_1440x360",
      file: "corporate/food_illust_head_08_1440x360.webp",
      thumb: "corporate/thumb/food_illust_head_08_1440x360.webp",
      category: "飲食総合系",
      title: "店舗・ブランド事業",
      width: 1440,
      height: 360,
      series: "corporate",
      style: "イラスト",
      kind: "事業紹介見出し",
      brand: "TABLE LINK",
      type: "事業紹介見出し",
    },
    {
      id: "corporate-food_illust_hero_05_1600x600",
      file: "corporate/food_illust_hero_05_1600x600.webp",
      thumb: "corporate/thumb/food_illust_hero_05_1600x600.webp",
      category: "飲食総合系",
      title: "食卓から、世界を明るく。",
      width: 1600,
      height: 600,
      series: "corporate",
      style: "イラスト",
      kind: "キービジュアル",
      brand: "TABLE LINK",
      type: "キービジュアル",
    },
    {
      id: "corporate-food_illust_hero_06_1600x600",
      file: "corporate/food_illust_hero_06_1600x600.webp",
      thumb: "corporate/thumb/food_illust_hero_06_1600x600.webp",
      category: "飲食総合系",
      title: "おいしいを、もっと身近に。",
      width: 1600,
      height: 600,
      series: "corporate",
      style: "イラスト",
      kind: "キービジュアル",
      brand: "TABLE LINK",
      type: "キービジュアル",
    },
    {
      id: "corporate-food_photo_head_03_1440x360",
      file: "corporate/food_photo_head_03_1440x360.webp",
      thumb: "corporate/thumb/food_photo_head_03_1440x360.webp",
      category: "飲食総合系",
      title: "飲食事業",
      width: 1440,
      height: 360,
      series: "corporate",
      style: "写真",
      kind: "事業紹介見出し",
      brand: "TABLE LINK",
      type: "事業紹介見出し",
    },
    {
      id: "corporate-food_photo_head_04_1440x360",
      file: "corporate/food_photo_head_04_1440x360.webp",
      thumb: "corporate/thumb/food_photo_head_04_1440x360.webp",
      category: "飲食総合系",
      title: "店舗運営・開発",
      width: 1440,
      height: 360,
      series: "corporate",
      style: "写真",
      kind: "事業紹介見出し",
      brand: "TABLE LINK",
      type: "事業紹介見出し",
    },
    {
      id: "corporate-food_photo_hero_01_1600x600",
      file: "corporate/food_photo_hero_01_1600x600.webp",
      thumb: "corporate/thumb/food_photo_hero_01_1600x600.webp",
      category: "飲食総合系",
      title: "食で、人をつなぐ。笑顔を、もっと。",
      width: 1600,
      height: 600,
      series: "corporate",
      style: "写真",
      kind: "キービジュアル",
      brand: "TABLE LINK",
      type: "キービジュアル",
    },
    {
      id: "corporate-food_photo_hero_02_1600x600",
      file: "corporate/food_photo_hero_02_1600x600.webp",
      thumb: "corporate/thumb/food_photo_hero_02_1600x600.webp",
      category: "飲食総合系",
      title: "おいしさを、まっすぐ届ける。",
      width: 1600,
      height: 600,
      series: "corporate",
      style: "写真",
      kind: "キービジュアル",
      brand: "TABLE LINK",
      type: "キービジュアル",
    },
    {
      id: "corporate-it_illust_head_07_1440x360",
      file: "corporate/it_illust_head_07_1440x360.webp",
      thumb: "corporate/thumb/it_illust_head_07_1440x360.webp",
      category: "ITコンサルティング",
      title: "クラウド・システム支援",
      width: 1440,
      height: 360,
      series: "corporate",
      style: "イラスト",
      kind: "事業紹介見出し",
      brand: "NEXA SHIFT",
      type: "事業紹介見出し",
    },
    {
      id: "corporate-it_illust_head_08_1440x360",
      file: "corporate/it_illust_head_08_1440x360.webp",
      thumb: "corporate/thumb/it_illust_head_08_1440x360.webp",
      category: "ITコンサルティング",
      title: "データ活用",
      width: 1440,
      height: 360,
      series: "corporate",
      style: "イラスト",
      kind: "事業紹介見出し",
      brand: "NEXA SHIFT",
      type: "事業紹介見出し",
    },
    {
      id: "corporate-it_illust_hero_05_1600x600",
      file: "corporate/it_illust_hero_05_1600x600.webp",
      thumb: "corporate/thumb/it_illust_hero_05_1600x600.webp",
      category: "ITコンサルティング",
      title: "複雑な課題に、明快な道筋を。",
      width: 1600,
      height: 600,
      series: "corporate",
      style: "イラスト",
      kind: "キービジュアル",
      brand: "NEXA SHIFT",
      type: "キービジュアル",
    },
    {
      id: "corporate-it_illust_hero_06_1600x600",
      file: "corporate/it_illust_hero_06_1600x600.webp",
      thumb: "corporate/thumb/it_illust_hero_06_1600x600.webp",
      category: "ITコンサルティング",
      title: "人とデータが、未来を動かす。",
      width: 1600,
      height: 600,
      series: "corporate",
      style: "イラスト",
      kind: "キービジュアル",
      brand: "NEXA SHIFT",
      type: "キービジュアル",
    },
    {
      id: "corporate-it_photo_head_03_1440x360",
      file: "corporate/it_photo_head_03_1440x360.webp",
      thumb: "corporate/thumb/it_photo_head_03_1440x360.webp",
      category: "ITコンサルティング",
      title: "DX推進支援",
      width: 1440,
      height: 360,
      series: "corporate",
      style: "写真",
      kind: "事業紹介見出し",
      brand: "NEXA SHIFT",
      type: "事業紹介見出し",
    },
    {
      id: "corporate-it_photo_head_04_1440x360",
      file: "corporate/it_photo_head_04_1440x360.webp",
      thumb: "corporate/thumb/it_photo_head_04_1440x360.webp",
      category: "ITコンサルティング",
      title: "ITコンサルティング",
      width: 1440,
      height: 360,
      series: "corporate",
      style: "写真",
      kind: "事業紹介見出し",
      brand: "NEXA SHIFT",
      type: "事業紹介見出し",
    },
    {
      id: "corporate-it_photo_hero_01_1600x600",
      file: "corporate/it_photo_hero_01_1600x600.webp",
      thumb: "corporate/thumb/it_photo_hero_01_1600x600.webp",
      category: "ITコンサルティング",
      title: "テクノロジーを、ビジネスの力に。",
      width: 1600,
      height: 600,
      series: "corporate",
      style: "写真",
      kind: "キービジュアル",
      brand: "NEXA SHIFT",
      type: "キービジュアル",
    },
    {
      id: "corporate-it_photo_hero_02_1600x600",
      file: "corporate/it_photo_hero_02_1600x600.webp",
      thumb: "corporate/thumb/it_photo_hero_02_1600x600.webp",
      category: "ITコンサルティング",
      title: "構想から実現へ。その先の未来へ。",
      width: 1600,
      height: 600,
      series: "corporate",
      style: "写真",
      kind: "キービジュアル",
      brand: "NEXA SHIFT",
      type: "キービジュアル",
    },
    {
      id: "corporate-trade_illust_head_07_1440x360",
      file: "corporate/trade_illust_head_07_1440x360.webp",
      thumb: "corporate/thumb/trade_illust_head_07_1440x360.webp",
      category: "総合商社",
      title: "国際物流",
      width: 1440,
      height: 360,
      series: "corporate",
      style: "イラスト",
      kind: "事業紹介見出し",
      brand: "KAIRO TRADING",
      type: "事業紹介見出し",
    },
    {
      id: "corporate-trade_illust_head_08_1440x360",
      file: "corporate/trade_illust_head_08_1440x360.webp",
      thumb: "corporate/thumb/trade_illust_head_08_1440x360.webp",
      category: "総合商社",
      title: "事業領域",
      width: 1440,
      height: 360,
      series: "corporate",
      style: "イラスト",
      kind: "事業紹介見出し",
      brand: "KAIRO TRADING",
      type: "事業紹介見出し",
    },
    {
      id: "corporate-trade_illust_hero_05_1600x600",
      file: "corporate/trade_illust_hero_05_1600x600.webp",
      thumb: "corporate/thumb/trade_illust_hero_05_1600x600.webp",
      category: "総合商社",
      title: "世界をつなぐ。未来をひらく。",
      width: 1600,
      height: 600,
      series: "corporate",
      style: "イラスト",
      kind: "キービジュアル",
      brand: "KAIRO TRADING",
      type: "キービジュアル",
    },
    {
      id: "corporate-trade_illust_hero_06_1600x600",
      file: "corporate/trade_illust_hero_06_1600x600.webp",
      thumb: "corporate/thumb/trade_illust_hero_06_1600x600.webp",
      category: "総合商社",
      title: "共創で、新しい価値を。",
      width: 1600,
      height: 600,
      series: "corporate",
      style: "イラスト",
      kind: "キービジュアル",
      brand: "KAIRO TRADING",
      type: "キービジュアル",
    },
    {
      id: "corporate-trade_photo_head_03_1440x360",
      file: "corporate/trade_photo_head_03_1440x360.webp",
      thumb: "corporate/thumb/trade_photo_head_03_1440x360.webp",
      category: "総合商社",
      title: "事業紹介",
      width: 1440,
      height: 360,
      series: "corporate",
      style: "写真",
      kind: "事業紹介見出し",
      brand: "KAIRO TRADING",
      type: "事業紹介見出し",
    },
    {
      id: "corporate-trade_photo_head_04_1440x360",
      file: "corporate/trade_photo_head_04_1440x360.webp",
      thumb: "corporate/thumb/trade_photo_head_04_1440x360.webp",
      category: "総合商社",
      title: "グローバルネットワーク",
      width: 1440,
      height: 360,
      series: "corporate",
      style: "写真",
      kind: "事業紹介見出し",
      brand: "KAIRO TRADING",
      type: "事業紹介見出し",
    },
    {
      id: "corporate-trade_photo_hero_01_1600x600",
      file: "corporate/trade_photo_hero_01_1600x600.webp",
      thumb: "corporate/thumb/trade_photo_hero_01_1600x600.webp",
      category: "総合商社",
      title: "ひとつの世界に、無数の可能性を。",
      width: 1600,
      height: 600,
      series: "corporate",
      style: "写真",
      kind: "キービジュアル",
      brand: "KAIRO TRADING",
      type: "キービジュアル",
    },
    {
      id: "corporate-trade_photo_hero_02_1600x600",
      file: "corporate/trade_photo_hero_02_1600x600.webp",
      thumb: "corporate/thumb/trade_photo_hero_02_1600x600.webp",
      category: "総合商社",
      title: "変化の先へ、ともに進む。",
      width: 1600,
      height: 600,
      series: "corporate",
      style: "写真",
      kind: "キービジュアル",
      brand: "KAIRO TRADING",
      type: "キービジュアル",
    },
  ];
  const source = document.currentScript;
  const imageBase = new URL("../images/banners/", source.src);
  const urlFor = (path) => new URL(path, imageBase).href;
  const PAGE_SIZE = 12;
  const make = (name, className, text) => {
    const node = document.createElement(name);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const collectionLabel = (item) =>
    ({
      "ec-v1": "EC Vol. 01",
      "ec-v2": "EC Vol. 02",
      corporate: "コーポレート",
    })[item.series];
  const info = (item) =>
    [
      item.category,
      item.style || collectionLabel(item),
      item.kind,
      item.width + " × " + item.height + " px",
    ]
      .filter(Boolean)
      .join(" / ");
  const configurations = [
    {
      id: "banner-ec",
      no: "09",
      index: "ECバナーデザイン",
      title: "ECバナーデザイン",
      en: "EC BANNER DESIGN",
      tag: "EC / 広告バナー / AI活用",
      lead: "商品の魅力を伝え、次のアクションにつなぐ。",
      desc: "6カテゴリー・60案。商品特性や掲載枠に合わせたビジュアル・コピー・文字組み・CTAのデザインサンプル。Vol. 01とVol. 02で異なる構図と表現を試作しています。",
      match: (item) => item.series !== "corporate",
      filters: [
        { key: "category", label: "商品カテゴリー" },
        {
          key: "series",
          label: "制作シリーズ",
          format: (v) => (v === "ec-v1" ? "Vol. 01" : "Vol. 02"),
        },
      ],
    },
    {
      id: "banner-corporate",
      no: "10",
      index: "コーポレートバナーデザイン",
      title: "コーポレートバナーデザイン",
      en: "CORPORATE BANNER DESIGN",
      tag: "コーポレート / キービジュアル / AI活用",
      lead: "企業の世界観と事業の価値を、一枚のビジュアルに。",
      desc: "5業種・40案。サイトキービジュアルと事業紹介ページの見出しを、写真とイラストの2つの表現で制作したデザインサンプルです。",
      match: (item) => item.series === "corporate",
      filters: [
        { key: "category", label: "業種" },
        { key: "kind", label: "用途" },
        { key: "style", label: "表現" },
      ],
    },
  ];

  function start() {
    const works = document.getElementById("works");
    const last = document.getElementById("fleuria");
    if (!works || !last || !works.contains(last)) {
      console.warn(
        "Banner Design: #works / #fleuria が見つかりません。READMEの設置位置を確認してください。",
      );
      return;
    }
    const nav = works.querySelector(".work-index");
    if (
      document.getElementById("banner-ec") ||
      document.getElementById("banner-corporate")
    )
      return;
    let activeList = [],
      activeIndex = 0,
      returnFocus = null;
    const dialog = make("dialog", "bd-dialog");
    dialog.setAttribute("aria-labelledby", "bd-dialog-title");
    const dialogTop = make("div", "bd-dialog-top");
    const dialogTitle = make("h3", "bd-dialog-title");
    dialogTitle.id = "bd-dialog-title";
    const close = make("button", "bd-dialog-close", "閉じる ×");
    close.type = "button";
    dialogTop.append(dialogTitle, close);
    const stage = make("div", "bd-dialog-stage"),
      large = make("img");
    stage.append(large);
    const bottom = make("div", "bd-dialog-bottom"),
      move = make("div", "bd-dialog-move");
    const prev = make("button", "bd-button", "← 前へ"),
      next = make("button", "bd-button", "次へ →");
    prev.type = next.type = "button";
    const position = make("span", "bd-page-number");
    move.append(prev, position, next);
    const original = make("a", "bd-original", "原寸画像を別タブで開く ↗");
    original.target = "_blank";
    original.rel = "noopener";
    bottom.append(move, original);
    dialog.append(dialogTop, stage, bottom);
    document.body.append(dialog);
    function updateDialog() {
      const item = activeList[activeIndex];
      dialogTitle.textContent = item.title + " — " + info(item);
      large.src = urlFor(item.file);
      large.alt = item.title + "のバナー画像";
      original.href = urlFor(item.file);
      position.textContent = activeIndex + 1 + " / " + activeList.length;
      prev.disabled = activeIndex === 0;
      next.disabled = activeIndex === activeList.length - 1;
    }
    function step(n) {
      const target = activeIndex + n;
      if (target >= 0 && target < activeList.length) {
        activeIndex = target;
        updateDialog();
      }
    }
    close.addEventListener("click", () => dialog.close());
    prev.addEventListener("click", () => step(-1));
    next.addEventListener("click", () => step(1));
    dialog.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        step(-1);
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        step(1);
      }
    });
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => {
      large.removeAttribute("src");
      if (returnFocus && document.contains(returnFocus))
        returnFocus.focus({ preventScroll: true });
    });
    function show(list, index, trigger, event) {
      // A normal link remains available on browsers without native dialog support.
      if (
        typeof dialog.showModal !== "function" ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      event.preventDefault();
      activeList = list;
      activeIndex = index;
      returnFocus = trigger;
      updateDialog();
      dialog.showModal();
      close.focus();
    }
    let insertAfter = last;
    configurations.forEach((config) => {
      const data = ITEMS.filter(config.match);
      const project = make("article", "project bd-project");
      project.id = config.id;
      const top = make("div", "project-top");
      top.append(
        make("p", "eyebrow", "PROJECT " + config.no + " / " + config.en),
        make("span", "badge", "制作サンプル"),
      );
      const heading = make("div", "bd-heading");
      heading.append(
        make("p", "tag", config.tag),
        make("h3", "", config.title),
        make("p", "bd-lead", config.lead),
        make("p", "bd-description", config.desc),
      );
      const filters = make("div", "bd-filters");
      filters.setAttribute("role", "group");
      filters.setAttribute("aria-label", config.title + "の絞り込み");
      const selects = {};
      config.filters.forEach((filter) => {
        const label = make("label", "bd-filter"),
          span = make("span", "", filter.label),
          select = make("select");
        const all = make("option", "", "すべて");
        all.value = "";
        select.append(all);
        [...new Set(data.map((x) => x[filter.key]))]
          .filter(Boolean)
          .forEach((value) => {
            const option = make(
              "option",
              "",
              filter.format ? filter.format(value) : value,
            );
            option.value = value;
            select.append(option);
          });
        label.append(span, select);
        filters.append(label);
        selects[filter.key] = select;
      });
      const reset = make("button", "bd-button bd-reset", "絞り込みを解除");
      reset.type = "button";
      filters.append(reset);
      const count = make("p", "bd-count");
      count.setAttribute("role", "status");
      count.setAttribute("aria-live", "polite");
      const grid = make("div", "bd-grid");
      grid.id = config.id + "-grid";
      const pages = make("div", "bd-pagination");
      const first = make("button", "bd-button", "最初"),
        back = make("button", "bd-button", "← 前へ"),
        pageNo = make("span", "bd-page-number"),
        forward = make("button", "bd-button", "次へ →"),
        end = make("button", "bd-button", "最後");
      [first, back, forward, end].forEach((button) => {
        button.type = "button";
        button.setAttribute("aria-controls", grid.id);
      });
      pages.append(first, back, pageNo, forward, end);
      const note = make(
        "p",
        "bd-note",
        "※ 架空企業・架空商品を題材とするデザインサンプルです。実際のクライアント案件・販売実績・公開サイトではありません。",
      );
      project.append(top, heading, filters, count, grid, pages, note);
      insertAfter.after(project);
      insertAfter = project;
      if (nav) {
        const link = make("a");
        link.href = "#" + config.id;
        link.append(
          make("span", "", config.no),
          document.createTextNode(config.index),
        );
        nav.append(link);
      }
      let page = 1,
        filtered = [];
      const numberOfPages = () =>
        Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
      function render() {
        filtered = data.filter((item) =>
          Object.entries(selects).every(
            ([key, select]) => !select.value || item[key] === select.value,
          ),
        );
        page = Math.min(page, numberOfPages());
        const offset = (page - 1) * PAGE_SIZE;
        grid.replaceChildren();
        if (!filtered.length)
          grid.append(
            make(
              "p",
              "bd-empty",
              "該当する作品がありません。絞り込み条件を変更してください。",
            ),
          );
        const frag = document.createDocumentFragment();
        filtered.slice(offset, offset + PAGE_SIZE).forEach((item, i) => {
          const figure = make("figure", "bd-card"),
            a = make("a");
          a.href = urlFor(item.file);
          a.target = "_blank";
          a.rel = "noopener";
          a.setAttribute("aria-label", item.title + "の画像を拡大");
          // GA4計測用：ここから追加
          a.dataset.workId = item.id;
          a.dataset.workTitle = item.title;
          a.dataset.workCategory = item.category;
          a.dataset.workSeries = item.series;
          // ここまで追加
          const img = make("img");
          img.src = urlFor(item.thumb);
          img.alt = item.title + "のバナー";
          img.loading = "lazy";
          img.decoding = "async";
          const icon = make("span", "bd-zoom", "↗");
          icon.setAttribute("aria-hidden", "true");
          a.append(img, icon);
          a.addEventListener("click", (event) =>
            show(filtered, offset + i, a, event),
          );
          const caption = make("figcaption");
          caption.append(
            make("span", "bd-card-title", item.title),
            make("span", "bd-card-meta", info(item)),
          );
          figure.append(a, caption);
          frag.append(figure);
        });
        grid.append(frag);
        count.textContent = filtered.length
          ? filtered.length +
            "件中 " +
            (offset + 1) +
            "–" +
            Math.min(offset + PAGE_SIZE, filtered.length) +
            "件を表示"
          : "0件";
        pageNo.textContent = page + " / " + numberOfPages();
        first.disabled = back.disabled = page === 1;
        forward.disabled = end.disabled = page === numberOfPages();
        pages.hidden = numberOfPages() <= 1;
      }
      function changePage(target) {
        page = target;
        render();
        grid.scrollIntoView({ block: "start", behavior: "auto" });
      }
      Object.values(selects).forEach((select) =>
        select.addEventListener("change", () => {
          page = 1;
          render();
        }),
      );
      reset.addEventListener("click", () => {
        Object.values(selects).forEach((s) => (s.value = ""));
        page = 1;
        render();
      });
      first.addEventListener("click", () => changePage(1));
      back.addEventListener("click", () => changePage(Math.max(1, page - 1)));
      forward.addEventListener("click", () =>
        changePage(Math.min(numberOfPages(), page + 1)),
      );
      end.addEventListener("click", () => changePage(numberOfPages()));
      render();
    });
    // Resolve direct URL hashes, which were absent from the page before injection.
    if (["#banner-ec", "#banner-corporate"].includes(location.hash)) {
      requestAnimationFrame(() =>
        document
          .querySelector(location.hash)
          ?.scrollIntoView({ block: "start", behavior: "auto" }),
      );
    }
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", start, { once: true });
  else start();
})();
