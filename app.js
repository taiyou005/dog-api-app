const express = require("express");
const axios = require("axios");

const app = express();

// トップページ
app.get("/", async (req, res) => {
  try {
    // Dog APIから犬の画像を1枚もらう
    const response = await axios.get("https://dog.ceo/api/breeds/image/random");
    const imageUrl = response.data.message;

    // ブラウザに表示するHTML
    res.send(`
      <html>
        <head>
          <title>Dog API Sample</title>
        </head>
        <body style="text-align:center;">
          <h1>🐶 Random Dog Image</h1>
          <img src="${imageUrl}" width="400">
          <p>ページを更新すると犬が変わるよ！</p>
        </body>
      </html>
    `);
  } catch (error) {
    res.send("エラーが起きたよ 😢");
  }
});

// サーバ起動
app.listen(30004, () => {
  console.log("サーバが起動しました！");
});
