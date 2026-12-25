export const metadata = {
  title: "プライバシーポリシー｜父親OS",
  description: "father-os.com のプライバシーポリシーです。",
  alternates: {
    canonical: "https://father-os.com/privacy/",
  },
  openGraph: {
    title: "プライバシーポリシー｜父親OS",
    description: "father-os.com のプライバシーポリシーです。",
    url: "https://father-os.com/privacy/",
  },
};

export default function PrivacyPage() {
  return (
    <main className="section-shell privacy" style={{ maxWidth: 760, margin: "0 auto", padding: "64px 20px", lineHeight: 1.9 }}>
      <h1>プライバシーポリシー</h1>
      <p>father-os.com（以下「本サイト」）は、はらはた敏之が運営しています。本サイトでの情報の取り扱いは、次のとおりです。</p>
      <h2>アクセス解析について</h2>
      <p>本サイトでは、サイトの利用状況を把握するためにGoogleアナリティクスを利用しています。GoogleアナリティクスはCookieを使ってデータを収集しますが、個人を特定する情報は含まれません。収集を望まない場合は、ブラウザの設定でCookieを無効にできます。</p>
      <h2>父親OS診断とLINEについて</h2>
      <p>父親OS診断は外部サイトで提供しています。診断結果の続きをLINEで受け取る場合は、LINEの友だち追加が必要です。登録は任意で、登録しなくても診断自体は利用できます。</p>
      <h2>外部サイトへのリンクについて</h2>
      <p>本サイトからリンクしている外部サイト（note、Substack、各種SNS、電子書籍の販売ページなど）での情報の取り扱いは、各サイトのプライバシーポリシーをご確認ください。</p>
      <h2>お問い合わせ</h2>
      <p>本サイトについてのご質問は、こちらからお寄せください。</p>
      <p><a href="https://forms.gle/6SGdRtHH89pzovg1A" target="_blank" rel="noreferrer">お問い合わせフォーム（別タブ）</a></p>
      <p style={{ marginTop: 40 }}><a href="/">← トップへ戻る</a></p>
    </main>
  );
}
