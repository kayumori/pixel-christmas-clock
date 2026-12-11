# Pixel Run Clock · Christmas

[ウィジェットを開く](https://kayumori.github.io/pixel-christmas-clock/)

公開中の [Pixel Run Clock](https://kayumori.github.io/pixel-run-clock/) の街並み版から作成した、独立したクリスマス版です。

フリップ時計、山と6地区の街並み、時刻に応じた空、60秒で走るキャラクター、左右の幅調整、ライト／ダーク切り替えを引き継いだクリスマス版です。街並みは積雪とクリスマスの飾りを描き込んだ画像素材へ差し替え、人物は元の顔・体型・雰囲気を保ち、サンタ衣装で白い袋を担ぐ姿にしています。

`` が配信用ファイルです。外部ライブラリや外部フォントは使用しません。

画像は内蔵ImageGenで作成。制作条件は [ART-NOTES.md](ART-NOTES.md) に記録しています。街並みは元と同じ2304×128の6地区、走行素材は768×96の8コマに最適化しています。

## 埋め込み

Notionでは公開URLを「埋め込み」に貼り付け、元のウィジェットと同じ横長の枠に調整します。推奨高さは160〜260pxです。

- `?theme=dark` / `?theme=light`: 初回のテーマ指定。手動で切り替えた設定がある場合は保存済み設定が優先されます。
- `?snow=off`: 雪を非表示にします。
- OSの「視差効果を減らす」設定に対応しています。

保存キーは `pxchristmas-theme` と `pxchristmas-split` で、元のウィジェットと独立しています。元のファイルや公開先への変更はありません。

## ローカル実行

```sh
python3 -m http.server 8768 --directory . --bind 127.0.0.1
```
