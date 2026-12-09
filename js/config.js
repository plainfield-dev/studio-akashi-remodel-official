/* ==========================================================================
   Site Configuration — Studio AKASHI
   公開後に差し替える設定値（ココナラ/ランサーズURL・プロフィール公開名・画像）を
   このファイルに一元化しています。
   ========================================================================== */

window.STUDIO_AKASHI_CONFIG = {
  /**
   * プロフィール公開名・画像（差し替え箇所）
   * ------------------------------------------------------------------------
   * ニックネームが確定したら displayName を「Studio AKASHI / 〇〇」に変更し、
   * isPlaceholderName を false にしてください（実名は記載しない運用）。
   * プロフィール画像を差し替える場合は imageSrc と imageAlt を変更してください。
   */
  profile: {
    displayName: "Studio AKASHI / 代表（ニックネーム後日設定）",
    isPlaceholderName: true,
    imageSrc: "./assets/svg/profile-placeholder.svg",
    imageAlt: "Studio AKASHI プロフィール仮ロゴビジュアル"
  },

  /**
   * お問い合わせ・出品ページ窓口（差し替え箇所）
   * ------------------------------------------------------------------------
   * ココナラ・ランサーズの出品ページURLが確定したら、url に "https://..." を
   * 設定するだけで全ページの該当ボタンが自動的に外部リンクとして有効化されます。
   * url が空文字 "" の間は「準備中（クリック不可＋案内表示）」となります。
   */
  platforms: {
    coconala: {
      name: "ココナラ",
      url: "", // 例: "https://coconala.com/users/XXXXXXX"
      ctaLabel: "ココナラの出品ページへ進む",
      pendingLabel: "ココナラ出品ページ",
      activeNote: "ココナラの出品ページから、サービス詳細の確認・お見積り相談・ご依頼が可能です。",
      pendingNote: "出品ページは現在準備中です。公開後、こちらから直接ご相談・お見積りいただけます。"
    },
    lancers: {
      name: "ランサーズ",
      url: "", // 例: "https://www.lancers.jp/profile/XXXXXXX"
      ctaLabel: "ランサーズの出品ページへ進む",
      pendingLabel: "ランサーズ出品ページ",
      activeNote: "ランサーズのページから、ご相談・直接依頼・お見積りのやり取りが可能です。",
      pendingNote: "出品ページは現在準備中です。公開後、こちらから直接ご相談・ご依頼いただけます。"
    }
  },

  /**
   * 業種別 見本サイト集（studio-akashi-samples）
   */
  samples: {
    portalUrl: "https://plainfield-dev.github.io/studio-akashi-samples/",
    foodUrl: "https://plainfield-dev.github.io/studio-akashi-samples/food/",
    hairUrl: "https://plainfield-dev.github.io/studio-akashi-samples/hair/",
    nailUrl: "https://plainfield-dev.github.io/studio-akashi-samples/nail/"
  }
};
