"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

  let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156, distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
  ];

app.get("/keiyo", (req, res) => {
  let station = [
  { id:1, code:"JE01", name:"東京駅"},
  { id:2, code:"JE07", name:"舞浜駅"},
  { id:3, code:"JE12", name:"新習志野駅"},
  { id:4, code:"JE13", name:"幕張豊砂駅"},
  { id:5, code:"JE14", name:"海浜幕張駅"},
  { id:6, code:"JE05", name:"新浦安駅"},
  ];
  res.render('db1', { data: station });
});

app.get("/keiyo", (req, res) => {
  let station = [
  { id:1, code:"JE01", name:"東京駅"},
  { id:2, code:"JE07", name:"舞浜駅"},
  { id:3, code:"JE12", name:"新習志野駅"},
  { id:4, code:"JE13", name:"幕張豊砂駅"},
  { id:5, code:"JE14", name:"海浜幕張駅"},
  { id:6, code:"JE05", name:"新浦安駅"},
  ];
  res.render('db2', { data: station });
});

app.post("/keiyo_add", (req, res) => {
  const code = req.body.code;
  const name = req.body.name;

  const id = station.length + 1;

  station.push({
    id: id,
    code: code,
    name: name
  });

  res.redirect("/keiyo");
});

app.post("/keiyo_add", (req, res) => {
  const code = req.body.code;
  const name = req.body.name;

  const id = station.length + 1;

  station.push({
    id: id,
    code: code,
    name: name
  });

  res.redirect("/keiyo");
});



app.get("/songs", (req, res) => {
  let songs = [
  { id: 1, title: "シャンデリアワルツ", artist: "UNISON SQUARE GARDEN", genre: "ロック" },
  { id: 2, title: "アルクアラウンド", artist: "サカナクション", genre: "ロック" },
  { id: 3, title: "メーデー", artist: "BUMP OF CHiCKEN", genre: "ロック" }
  ];
  res.render("song", { data: songs });
});

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

app.get("/keiyo2", (req, res) => {
  res.render('keiyo2', {data: station2});
});

app.get("/keiyo2/create", (req, res) => {
  res.redirect('/public/keiyo2_new.html');
});

app.get("/keiyo2/:number", (req, res) => {
  const number = req.params.number;
  const detail = station2[number];
  res.render('keiyo2_detail', {id: number, data: detail});
});

app.post("/keiyo2", (req, res) => {
  const id = station2.length + 1;
  const code = req.body.code;
  const name = req.body.name;
  const change = req.body.change;
  const passengers = req.body.passengers;
  const distance = req.body.distance;

  station2.push({
    id: id,
    code: code,
    name: name,
    change: change,
    passengers: passengers,
    distance: distance
  });

  console.log(station2);
  res.redirect('/keiyo2');
});

app.get("/keiyo2/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = station2[number];
  res.render('keiyo2_edit', {id: number, data: detail});
});

app.post("/keiyo2/update/:number", (req, res) => {
  station2[req.params.number].code = req.body.code;
  station2[req.params.number].name = req.body.name;
  station2[req.params.number].change = req.body.change;
  station2[req.params.number].passengers = req.body.passengers;
  station2[req.params.number].distance = req.body.distance;

  console.log(station2);
  res.redirect('/keiyo2');
});

app.post("/keiyo2/delete/:number", (req, res) => {
  const number = req.params.number;
  station2.splice(number, 1);
  res.redirect('/keiyo2');
});

let artists = [
  {name:"UNISON SQUARE GARDEN", type:"バンド", song:"シュガーソングとビターステップ"},
  {name:"back number", type:"バンド", song:"高嶺の花子さん"},
  {name:"galileo galilei", type:"バンド", song:"青い栞"},
  {name:"サカナクション", type:"バンド", song:"新宝島"},
  {name:"Official髭男dism", type:"バンド", song:"Pretender"},
];

app.get("/artist", (req, res) => {
  res.render('artist', {data: artists});
});

app.get("/artist/create", (req, res) => {
  res.redirect('/public/artist_new.html');
});

app.get("/artist/:number", (req, res) => {
  const number = req.params.number;
  res.render('artist_detail', {
    id: number,
    data: artists[number]
  });
});

app.post("/artist", (req, res) => {
  artists.push({
    name: req.body.name,
    type: req.body.type,
    song: req.body.song
  });
  res.redirect('/artist');
});

app.get("/artist/edit/:number", (req, res) => {
  const number = req.params.number;
  res.render('artist_edit', {
    id: number,
    data: artists[number]
  });
});

app.post("/artist/update/:number", (req, res) => {
  const number = req.params.number;
  artists[number].name = req.body.name;
  artists[number].type = req.body.type;
  artists[number].song = req.body.song;
  res.redirect('/artist');
});

app.post("/artist/delete/:number", (req, res) => {
  const number = req.params.number;
  artists.splice(number, 1);
  res.redirect('/artist');
});

let players = [
  {name:"栗原陵矢", team:"ソフトバンク", homeruns:40, year:2026},
  {name:"佐藤輝明", team:"阪神", homeruns:39, year:2026},
  {name:"山口航輝", team:"ロッテ", homeruns:38, year:2026},
  {name:"森下翔太", team:"阪神", homeruns:35, year:2026},
  {name:"レイエス", team:"日本ハム", homeruns:32, year:2026},
  {name:"近藤健介", team:"ソフトバンク", homeruns:32, year:2026},
  {name:"牧秀悟", team:"DeNA", homeruns:30, year:2026},
  {name:"正木智也", team:"ソフトバンク", homeruns:28, year:2026},
  {name:"ダルベック", team:"巨人", homeruns:25, year:2026},
  {name:"細川成也", team:"中日", homeruns:25, year:2026}
];

app.get("/npb", (req, res) => {
  players.sort((a, b) => b.homeruns - a.homeruns);
  res.render('npb', {data: players});
});

app.get("/npb/create", (req, res) => {
  res.redirect('/public/npb_new.html');
});

app.get("/npb/:number", (req, res) => {
  const number = req.params.number;
  res.render('npb_detail', {
    id: number,
    data: players[number]
  });
});

app.post("/npb", (req, res) => {
  players.push({
    name: req.body.name,
    team: req.body.team,
    homeruns: Number(req.body.homeruns),
    year: Number(req.body.year)
  });

  res.redirect('/npb');
});

app.get("/npb/edit/:number", (req, res) => {
  const number = req.params.number;
  res.render('npb_edit', {
    id: number,
    data: players[number]
  });
});

app.post("/npb/update/:number", (req, res) => {
  const number = req.params.number;

  players[number].name = req.body.name;
  players[number].team = req.body.team;
  players[number].homeruns = Number(req.body.homeruns);
  players[number].year = Number(req.body.year);

  res.redirect('/npb');
});


app.post("/npb/delete/:number", (req, res) => {
  const number = req.params.number;

  players.splice(number, 1);

  res.redirect('/npb');
});

let foods = [
  {name:"ラーメン", genre:"日本料理", reason:"スープ、麺、具材どれをとっても美味しいため", rating:5},
  {name:"うどん", genre:"日本料理", reason:"麺のコシ、香り高きつゆのおいしさが素晴らしいため", rating:5},
  {name:"ガパオライス", genre:"タイ料理", reason:"スパイスの風味、程よい辛さがご飯と合うから", rating:5},
  {name:"天津飯", genre:"日本料理", reason:"ご飯、あん（京風あん以外認めない）、ふわっとした卵の比率が素晴らしい", rating:5},
  {name:"味噌汁", genre:"日本料理", reason:"味噌の強い塩味にあとから来る出汁の香りが素晴らしい", rating:5}
];

app.get("/food", (req, res) => {
  res.render('food', {data: foods});
});

app.get("/food/create", (req, res) => {
  res.redirect('/public/food_new.html');
});

app.get("/food/:number", (req, res) => {
  const number = req.params.number;
  res.render('food_detail', {
    id: number,
    data: foods[number]
  });
});


app.post("/food", (req, res) => {
  foods.push({
    name: req.body.name,
    genre: req.body.genre,
    reason: req.body.reason,
    rating: Number(req.body.rating)
  });

  res.redirect('/food');
});

app.get("/food/edit/:number", (req, res) => {
  const number = req.params.number;
  res.render('food_edit', {
    id: number,
    data: foods[number]
  });
});

app.post("/food/update/:number", (req, res) => {
  const number = req.params.number;

  foods[number].name = req.body.name;
  foods[number].genre = req.body.genre;
  foods[number].reason = req.body.reason;
  foods[number].rating = Number(req.body.rating);

  res.redirect('/food');
});

app.post("/food/delete/:number", (req, res) => {
  const number = req.params.number;

  foods.splice(number, 1);

  res.redirect('/food');
});

app.get("/", (req, res) => {
  res.redirect('/public/index.html');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
