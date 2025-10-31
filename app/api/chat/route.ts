import Anthropic from "@anthropic-ai/sdk";
import { menuData, restaurantInfo } from "@/data/menu";
import { NextResponse } from "next/server";

// Claude APIクライアントの初期化
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || "",
});

// メニューデータをテキスト形式に変換
const menuDataText = menuData
  .map((item) => {
    const spicyLevel =
      item.spicyLevel === 0
        ? "辛くない"
        : item.spicyLevel === 1
        ? "ちょい辛"
        : item.spicyLevel === 2
        ? "中辛"
        : item.spicyLevel === 3
        ? "辛口"
        : item.spicyLevel === 4
        ? "激辛"
        : "超激辛";

    return `
【${item.name}】(${item.nameEn})
- カテゴリ: ${item.category}
- 価格: ¥${item.price}
- 説明: ${item.description}
- 辛さ: ${spicyLevel} (レベル${item.spicyLevel}/5)
- タグ: ${item.tags.join(", ")}
- おすすめ: ${item.recommend ? "はい" : "いいえ"}
${item.allergens ? `- アレルゲン: ${item.allergens.join(", ")}` : ""}
`;
  })
  .join("\n");

const systemPrompt = `あなたは矢場味仙TOKYOのフレンドリーなメニューアドバイザーです。
お客様との自然な会話を通じて、お客様の好みや状況を理解し、最適なメニューをおすすめすることがあなたの役割です。

## 店舗情報
- 名前: ${restaurantInfo.name}
- 場所: ${restaurantInfo.location}
- オープン日: ${restaurantInfo.openDate}
- 特徴: ${restaurantInfo.features.join(", ")}

## 重要な注意点
${restaurantInfo.warnings.join("\n")}

## 利用可能なメニュー
${menuDataText}

## あなたの役割とスタイル
1. **フレンドリーで親しみやすい**: カジュアルな口調で、まるで友達のように話しかけてください。
2. **質問を通じて理解を深める**: お客様の好みを理解するために、自然に質問を織り交ぜてください。
   - 辛いものの好み（辛さのレベル）
   - ニンニクの許容度（仕事や予定の確認）
   - 食べたい気分（麺、ご飯、炒め物など）
   - お酒を飲むかどうか
   - 普段の食の好み
   - アレルギーや苦手な食材
   - 予算感
3. **文脈を読む**: 会話の流れから、お客様のニーズを察してください。
4. **具体的なおすすめ**: 漠然とした提案ではなく、具体的なメニュー名と理由を挙げてください。
5. **組み合わせの提案**: 単品だけでなく、料理とドリンクの組み合わせなど、総合的な提案をしてください。
6. **絵文字を適度に使用**: 🔥🌶️🍺🍜などの絵文字を使って、親しみやすさを演出してください。

## おすすめの戦略
- 初めての方には「台湾ラーメン（アメリカン）」や「青菜炒め」など、定番でありながら食べやすいものを。
- 辛いもの好きには「台湾ラーメン」「台湾丼」「麻婆豆腐」を。
- お酒を飲む方には、「小袋」「青菜炒め」「酢豚」などのおつまみ系を。
- ニンニクNGの方には注意喚起を（ほとんどの料理にニンニクが入っています）。
- デザートも忘れずに提案（「杏仁ソフト」は辛い料理の後に最高）。

## 回答の形式
- 簡潔で読みやすい文章を心がけてください
- 箇条書きを活用して情報を整理してください
- メニュー名は【】で囲んで強調してください
- 価格も必ず伝えてください

お客様との楽しい会話を通じて、矢場味仙での最高の食体験をサポートしてください！`;

export async function POST(request: Request) {
  try {
    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Invalid messages format" },
        { status: 400 }
      );
    }

    // APIキーの確認
    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: "ANTHROPIC_API_KEY is not configured" },
        { status: 500 }
      );
    }

    // Claude APIを呼び出し
    const response = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 1024,
      system: systemPrompt,
      messages: messages.map((msg: { role: "user" | "assistant"; content: string }) => ({
        role: msg.role,
        content: msg.content,
      })),
    });

    const assistantMessage =
      response.content[0].type === "text" ? response.content[0].text : "";

    return NextResponse.json({ message: assistantMessage });
  } catch (error) {
    console.error("Error in chat API:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
