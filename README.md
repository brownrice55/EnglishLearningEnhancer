<p>I'm creating this program to enhance my programming skills and pursue my hobbies.
Furthermore, this program is incomplete, and I am still uncertain about my programming skills.</p>
<p>このプログラムは個人の趣味で自分のプログラムの勉強のために書いています。
また、未完成ですし、自分のプログラミングスキルにもまだ自信が持てない状態です。</p>

<p>I have not assigned a license to this program.
Therefore, refrain from using it, including uploading, distributing, and other actions.</p>
<p>ライセンスは指定しておりません。
どこかにアップロードしたり、配布することなどはご遠慮いただけますと幸いです。</p>

<p>I am currently studying English and aiming to enhance both my English skills and my programming skills.
Could you please let me know if there are any errors in my English or code?</p>
<p>また、現在、英語とプログラミングの両方を勉強しています。
おかしなところがありましたら、ご指摘いただけますと幸いです。</p>

# EnglishLearningEnhancer
> 英語力強化アプリ

## 概要
<p>This app is designed exclusively for me to learn English joyfully and enhance my reading speed, hopefully allowing me to read and listen with precision.</p>
<p>楽しみながら学べて、英語を読む速度を上げたり、しっかりと読める、聞けるようになる練習をするための、自分のためのアプリです。</p>

## 機能
<ul>
<li>speed reading<br>速読</li>
<li>typing<br>写経</li>
<li>writing<br>ライティング</li>
<li>dictation<br>ディクテーション</li>
</ul>

<p>In addition to the functionalities mentioned above, I will include features for adding new data, editing existing data, and deleting data.</p>
<p>上記以外に、データの新規追加、編集、削除ができます。</p>

## JavaScript で実装

### メモ

<ul>
<li>WPMを保存して経過を確認できるようにしたい。</li>
<li>速く読めた文章はしばらく表示しないようにしたい（それぞれの機能の練習回数等の履歴を表示するか検討する）。</li>
<li>自動音声の動きが変なので見直す（en-GBとen-AUの時に変かも？一時停止後も進んでしまう：後でもう少し調べる）。</li>
<li>登録のページの削除について、どのように設置するか検討。</li>
<li>設定の「設定」ボタンは差分がある時だけ表示するように変更する。</li>
<li>「編集」と「設定」を同じ画面にした方が良いかもしれない？あるいは一覧画面でチェックがついている文章が分かるようにする？等、検討。</li>
<li>ボタンを押下した時の反応を検討。</li>
</ul>

### メモ-実装・対応済み

<ul>
<li><s>それぞれの画面で文章のデータをランダムに表示する。</s></li>
<li><s>パス名の保管は任意。音声データのパスがない場合は自動音声を使う。</s></li>
<li><s>写経はスラッシュ区切りのタイピングもできるようにする。</s></li>
<li><s>設定のページを見やすくする。</s></li>
<li><s>文章を保存する時のisCheckedをどうするか検討。</s></li>
<li><s>設定でチェックを入れて、勉強したい文章を選べるようにする（または問題数を絞れるようにするか検討）。</s></li>
<li><s>保管するデータに名前をつけて複数保管できるようにするか検討。</s></li>
<li><s>「全ての問題」を選択した時に、「もう一度練習する」ボタンを追加するか検討（速読にだけつけても良いかも？）。</s></li>
<li><s>入力の際にスラッシュの数が違う時にアラートを出す。</s></li>
<li><s>速読のページにストップウォッチを表示（読むときに焦るようにする）。同時にWPMも表示して、目標に届かない時は焦るようにする。</s></li>
<li><s>速読のページにテキストエリアを設けて、きちんと訳す練習ができるようにするか検討。</s></li>
<li><s>勉強中に残りの問題数を表示するか検討。</s></li>
</ul>

### 参考

<ul>
<li>https://janken.asotetu.work/js_tip/</li>
<li>https://developer.mozilla.org/ja/docs/Web/API/SpeechSynthesis</li>
<li>https://web-creates.com/code/js-web-speech-api/</li>
<li>https://1-notes.com/javascript-speechsynthesisutterance-pause-and-resume/</li>
<li>https://www.cyokodog.net/blog/web-speechi-api/</li>
<li>https://tcd-theme.com/2022/06/javascript-stopwatch.html</li>
<li>https://qiita.com/silane1001/items/a29602c7c8c507349e4e</li>
</ul>

#### Fisher-Yates shuffle 関連

<ul>
<li>https://tech-blog.s-yoshiki.com/entry/281</li>
<li>https://www.sejuku.net/blog/22432</li>
<li>https://chooblarin.com/post/array-shuffle/</li>
<li>https://qiita.com/may88seiji/items/69d5b05dff2c9d059155</li>
<li>https://zenn.dev/yoheimuta/articles/89e9b85e01fc4f</li>
</ul>

#### reset css

<ul>
<li>https://github.com/nicolas-cusan/destyle.css</li>
</ul>

## React.js で実装

### 参考

<ul>
<li>https://react-bootstrap.github.io/</li>
<li>https://react-hook-form.com/</li>
</ul>
