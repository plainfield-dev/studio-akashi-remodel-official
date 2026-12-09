/* ==========================================================================
   Site Configuration — Studio AKASHI
   公開後に差し替える設定値（問い合わせフォームURL・Instagram URL・プロフィール公開名・画像）を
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
   * 直接お問い合わせ窓口（問い合わせフォーム・Instagram DM）
   * ------------------------------------------------------------------------
   * 1. Formspree（https://formspree.io/）でフォームを作成し、発行された
   *    エンドポイントURL（例: "https://formspree.io/f/XXXXXXXX"）を
   *    formEndpoint に設定すると、フォーム送信が自動的に有効化されます。
   *    ※メールアドレス自体は表示・ソースともに一切記載しない運用です。
   * 2. Instagram DM のリンク先は instagramUrl で一元管理しています。
   */
  contact: {
    formEndpoint: "", // 例: "https://formspree.io/f/XXXXXXXX"
    instagramUrl: "https://www.instagram.com/studioakashijp",
    instagramHandle: "@studioakashijp"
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
