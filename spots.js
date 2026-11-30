// 能登の林業ガイド ― 2Dマップのスポットデータ
// 座標は、公表された情報（Wikipedia / GeoHack の各市町項目）で確認できた場所だけを登録しています。推測の座標は置きません。
// ピンは市町の代表点（中心部）で、対応する記事へリンクしています。
var SPOTS = [
  {"name": "輪島市", "area": "木々", "color": "#2f7d46", "lat": 37.39056, "lng": 136.89917, "desc": "曲がりのあるマアテの里。そして輪島塗の木地に使われるアテの産地です。", "anchor": "#spot-4", "note": "ピン：輪島市中心部（座標出典：Wikipedia「輪島市」）"},
  {"name": "穴水町", "area": "木々", "color": "#2f7d46", "lat": 37.23092, "lng": 136.91228, "desc": "成長の早いクサアテの中心地です。", "anchor": "#spot-3", "note": "ピン：穴水町中心部（座標出典：Wikipedia「穴水町」）"},
  {"name": "七尾市", "area": "木々", "color": "#2f7d46", "lat": 37.04314, "lng": 136.96744, "desc": "能登半島の付け根に位置する、エソアテの産地です。", "anchor": "#spot-3", "note": "ピン：七尾市中心部（座標出典：GeoHack「七尾市」）"},
  {"name": "能登町", "area": "恵み", "color": "#e8641e", "lat": 37.30658, "lng": 137.14997, "desc": "高級原木しいたけ「能登てまり」と「能登115」の生産と研究の地です。", "anchor": "#spot-5", "note": "ピン：能登町中心部（座標出典：Wikipedia「能登町」）"},
  {"name": "珠洲市", "area": "里山", "color": "#1f9d8f", "lat": 37.43633, "lng": 137.26047, "desc": "半島の先端。スズアテの産地であり、里山マイスターの学びの場があります。", "anchor": "#spot-8", "note": "ピン：珠洲市中心部（座標出典：Wikipedia「珠洲市」）"}
];

// ピンのない記事（地域全体がテーマで、確認できる一点がないもの）
var SPOTS_UNCONFIRMED = [
  {"no": 1, "title": "能登ヒバ（アテ）― 能登を象徴する木", "memo": "半島全体がテーマのためピンなし"},
  {"no": 2, "title": "四世代が一緒に育つ森", "memo": "奥能登各地のアテ林が対象のためピンなし"},
  {"no": 6, "title": "The Log Behind the Mushroom", "memo": "研究拠点は能登町（spot-5で登録済み）のため別ピンはなし"},
  {"no": 7, "title": "A Landscape the World Chose to Keep", "memo": "世界農業遺産の対象は能登地域全域のためピンなし"},
  {"no": 9, "title": "Half the Hands It Used to Have", "memo": "県全体がテーマのためピンなし"},
  {"no": 10, "title": "When the Mountains Moved", "memo": "被害は奥能登全域の340箇所のためピンなし"},
  {"no": 11, "title": "The Back Roads That Became Lifelines", "memo": "輪島市内各地の林道が対象。輪島のピンは spot-4 で登録済み"},
  {"no": 12, "title": "First Chainsaws on the Scene", "memo": "森林組合の活動は奥能登全域のためピンなし"}
];
