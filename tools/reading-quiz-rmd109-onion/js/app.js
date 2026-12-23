import Blog from "./components/blog.js";
import FrontPage from "./components/frontpage.js?v=4";
var app = Vue.createApp({
  data() {
    return {
      ifOnDev: (AppConfig == null) ? false : AppConfig.ifOnDev, //production evn first//false,
      currentQuiz: {
        index: 0,
        quizObject: null,
      },
      _currentReadingArticle: null,
      articles: [
        {
          key: "a",
          layoutCssClass: 'layout-company',
          url: 'https://www.ktnp.gov.tw/onion-festival',
          kvBannerPath: `./assets/img/banner-hengchun.svg`,
          title: `墾丁國家公園管理處`,
          clickTabTitle: `電子報`,
          publishInfo: `1060323 電子報`,
          author: `墾丁國家公園管理處`,
          ifHighlightToggleButton: false,
          content: `墾丁國家公園管理處邀請大家一起「作伙變『蔥』民」！一路往南，接近恆春半島的路上，可曾留意到沿路店攤販售的農產品已從菱角、蓮霧轉換成一顆顆圓滾飽滿的洋蔥了？洋蔥可是恆春居民捧在手掌心的寶貝之一！再加上瓊麻、港口茶，便成了大家所津津樂道的恆春三寶。人稱三怪之一的落山風，雖然不利其他作物生長，卻使得恆春出產的洋蔥更為甜美；港口茶迎著恆春鹹鹹的海風，浸出與福建原鄉茶種不同的風味；而瓊麻更是帶動早期恆春半島經濟發展的要角。此次洋蔥產季，管理處舉辦『作伙變"蔥"民』系列活動 (點擊下方卡片閱讀活動內容)：`,
          summary: `各活動詳情請上官網 www.ktnp.gov.tw 查詢，名額各限 30 人，即日起歡迎上網報名。活動報到時間為當日上午 8:20，報到地點為墾管處遊客中心。請視天候狀況穿著適合野外防曬服裝、布鞋、帽子、茶水或雨具。查詢電話：(08) 8861321 轉 253、511。`,
          tags: ["恆春", "洋蔥", "環境教育"],
          cardList: [
            {
              title: `恆春三寶`,
              subTitle: `洋蔥、瓊麻、港口茶…`,
              img: `./assets/img/card-three-treasures.svg`,
              from: ``,
              text: `恆春三寶指的是洋蔥、瓊麻和港口茶，這三項作物已陪伴半島居民約莫一世紀。落山風雖不利其他作物生長，卻讓恆春洋蔥更加甜美；港口茶迎著恆春鹹鹹的海風，能浸出與福建原鄉茶種不同的風味；瓊麻則是帶動早期恆春半島經濟發展的要角。`,
            },
            {
              title: `活動一：恆春三寶思想起`,
              subTitle: `4月8日 蔥農工作體驗…`,
              img: `./assets/img/card-activity-harvest.svg`,
              from: ``,
              text: `透過蔥農工作體驗（下田 ㄎㄠ 蔥頭）、環境教育活動（走入瓊麻時光隧道）、港口茶品嚐（有海風吹拂、鹽霧洗滌的特殊風味），帶領大家更進一步認識恆春這塊一年將近有半年在落山風吹拂下的土地孕育出的三寶有何特殊之處。`,
            },
            {
              title: `活動二：下鄉採蔥喝茶趣`,
              subTitle: `4月9日 在地食材料理…`,
              img: `./assets/img/card-activity-picnic.svg`,
              from: ``,
              text: `透過蔥農工作體驗、在地食材料理野餐趣，動手 DIY 過程中，認識恆春三寶的過往歷史與現今多元利用，從當季、在地食材引導出人人皆可輕易落實減少碳足跡的生活目標。`,
            },
          ],
          messageList: null,
        },
        {
          key: "b",
          layoutCssClass: 'layout-news',
          url: 'https://traveler-journal.com/hengchun-onion',
          title: `恆春有感`,
          clickTabTitle: `恆春有感`,
          publishInfo: `106.4.10`,
          author: `彥佑`,
          ifHighlightToggleButton: true,
          content: `
                    <section>
                      <p><b>[1]</b> 此次墾丁國家公園管理處舉辦洋蔥產季的系列活動，我們躬逢其盛，利用假日，來趟「國境之南」之旅。</p>
                    </section>
                    <section>
                      <p><b>[2]</b> 多數人吃過洋蔥，但未必見過洋蔥田！冬末初春，正是洋蔥收成之際；每每在南臺灣，尤其在車城、恆春一帶，常有遍野的洋蔥，從直立到橫躺，從田地到堆土車上。我從來不知道，原來小小一顆的洋蔥，在「數大便是美」的概念下，也能成就一幅令人嘆為觀止的畫面。</p>
                    </section>
                    <section>
                      <p><b>[3]</b> 堆土機，轟轟轟地在田埂間忙進忙出。農人俯著身，把一簍洋蔥倒進車裡，再俯身，再撿拾，再傾倒；再俯身，再撿拾，再傾倒；他們的動作，千篇一律，又熟稔又專業，在田間，他們儼然是最恪盡職責的土地英雄！我看到的不僅僅是洋蔥而已，而是農人的辛勞。無論是晴日當空，或是冷鋒南下，他們默默地守在洋蔥田裡，一顆顆採收著。</p>
                    </section>
                    <section>
                      <p><b>[4]</b> 我們也戴好帽子、外套、手套，全副武裝，下田體驗，即使汗如雨下，滿身塵土，大家還是在歡笑聲中採摘，一球又一球的洋蔥，各個渾圓飽滿。休息時，農人熱情的跟我們說，冬天生產的洋蔥特別好吃。冬天時，風不斷的吹，洋蔥為了生存，只好把自己的底盤根基打穩，所以發展出一顆顆圓圓又厚實的球莖，才能抵抗這麼嚴峻強勁的風，吃起來也越清甜香脆。</p>
                    </section>
                    <section>
                      <p><b>[5]</b> 「產量過剩時，洋蔥價格會暴跌，1 公斤 10 塊錢也賣不出去哩……」農人純樸黝黑的面龐和開朗的聲音，比洋蔥更有洋蔥的故事，令人無比揪心。要離開的時候，農人跟我說：「要不要多帶幾顆回去？送你啦！」我的懷中馬上多出一袋洋蔥，面對他們的熱情好客，果真「有洋蔥」，令人感動！</p>
                    </section>
                    <section>
                      <p><b>[6]</b> 回家後，洋蔥炒蛋、洋蔥燉肉、涼拌洋蔥……滿滿一桌的落山風伴手禮，吃下的每一口，是如此的香甜、充滿滋味呀！</p>
                    </section>
                        `,
          messageList: null,
          tags: ["恆春", "洋蔥", "遊記"],
        },
      ],
      quizes: [
        {
          title: `在「電子報」中，<b>恆春三寶</b>指的是下列哪個選項？`,
          articles: ['a'],
          type: "singleChoose",
          quiz: [
            { ifRightAnswer: false, text: `菱角、蓮霧、洋蔥` },
            { ifRightAnswer: false, text: `蓮霧、洋蔥、港口茶` },
            { ifRightAnswer: true, text: `洋蔥、瓊麻、港口茶` },
            { ifRightAnswer: false, text: `瓊麻、港口茶、蓮霧` },
          ],
        },
        {
          title: `在「電子報」中，「<b>港口茶</b>」形成特殊風味的主要因素為何？`,
          articles: ['a'],
          type: "singleChoose",
          quiz: [
            { ifRightAnswer: false, text: `茶葉品種` },
            { ifRightAnswer: true, text: `種植環境` },
            { ifRightAnswer: false, text: `製作過程` },
            { ifRightAnswer: false, text: `採摘方式` },
          ],
        },
        {
          title: `根據「電子報」，可以看出恆春「三寶」主要是根據<b><u>何種因素</u></b>選定？`,
          articles: ['a'],
          type: "singleChoose",
          quiz: [
            { ifRightAnswer: true, text: `歷史背景、經濟作物` },
            { ifRightAnswer: false, text: `歷史背景、文化特色` },
            { ifRightAnswer: false, text: `經濟作物、人民喜好` },
            { ifRightAnswer: false, text: `文化特色、人民喜好` },
          ],
        },
        {
          title: `「電子報」一文<b><u>最主要目的</u></b>為何？`,
          articles: ['a'],
          type: "singleChoose",
          quiz: [
            { ifRightAnswer: false, text: `舉辦農作體驗，活化農業人力` },
            { ifRightAnswer: true, text: `規劃農遊路線，推廣農特產品` },
            { ifRightAnswer: false, text: `行銷農特產品，打造品牌形象` },
            { ifRightAnswer: false, text: `開發新農作物，推動產業升級` },
          ],
        },
        {
          leadingText: `請點擊『恆春有感』閱讀作者彥佑的遊記。`,
          title: `根據「恆春有感」第五段，作者表示「我的懷中馬上多出一袋洋蔥，面對他們的熱情好客，果真『有洋蔥』，令人感動！」前後文的兩個「<b><u>洋蔥</u></b>」各是什麼意思？`,
          articles: ['a', 'b'],
          type: "singleChoose",
          quiz: [
            { ifRightAnswer: false, text: `第一個指農人送的洋蔥，第二個指作者採的洋蔥。` },
            { ifRightAnswer: false, text: `第一個指作者採的洋蔥，第二個指農人送的洋蔥。` },
            { ifRightAnswer: true, text: `第一個指農人送的洋蔥，第二個指作者對農人贈蔥的感動。` },
            { ifRightAnswer: false, text: `第一個指作者採的洋蔥，第二個指作者對採蔥收成的感動。` },
          ],
        },
        {
          title: `「<b>恆春有感</b>」的作者<b><u>最主要</u></b>想表達的內容是下列何者？`,
          articles: ['a', 'b'],
          type: "singleChoose",
          quiz: [
            { ifRightAnswer: false, text: `解釋恆春洋蔥美味的原因` },
            { ifRightAnswer: false, text: `記錄洋蔥的成長採收過程` },
            { ifRightAnswer: false, text: `抒發農人辛勤耕作的辛苦` },
            { ifRightAnswer: true, text: `描述出遊體驗的所見所聞` },
          ],
        },
        {
          title: `根據兩篇文章，「<b>恆春有感</b>」作者<b><u>最有可能</u></b>參加的活動為下列何者？`,
          articles: ['a', 'b'],
          type: "singleChoose",
          quiz: [
            { ifRightAnswer: true, text: `蔥農工作體驗` },
            { ifRightAnswer: false, text: `在地食材料理` },
            { ifRightAnswer: false, text: `環境教育體驗` },
            { ifRightAnswer: false, text: `港口茶品嘗` },
          ],
        },
        {
          title: `根據兩篇文章內容，舉例說明哪種環境因素或條件使得恆春洋蔥更加美味？請同時從兩篇文本內容舉例說明。<br><br><span class="text-muted small">參考範例一：第一篇電子報提到…<br>參考範例二：第二篇恆春有感提到…</span>`,
          articles: ['a', 'b'],
          type: "text",
          quiz: [
            { text: `` },
          ],
        },
        {
          leadingText: `以下兩題為相關題，可一併閱讀回答`,
          ifHideQuestionNumber: true,
          title: `
            9-1：在第一篇「電子報」中，墾丁國家公園管理處舉辦「恆春三寶思想起」和「下鄉採蔥喝茶趣」的系列活動。在「恆春有感」第五段中，蔥農提到「產量過剩時，洋蔥價格會暴跌」。請問舉辦這些活動，對於蔥農販售洋蔥有什麼幫助？請依據文本內容舉例，用自己的話說明。<br>
            9-2：請問在上述基礎，還能進一步改善什麼來增加蔥農洋蔥的販售？請依據文本內容與自己的經驗，經分析，提出自己的看法。`,
          articles: ['a', 'b'],
          type: "text",
          quiz: [
            { text: `` },
          ],
          innerHintList: [
            { hint: `9-1：`, lineBelow: 2 },
            { hint: `9-2：`, lineBelow: 2 },
          ],
        },
      ],
      answers: [
        // '1', '3', '0', '2', '1', '3',
        // 'abc', 'def', 'xxx'
      ],
      thisAnswer: null,
      apis: null,
      ifBlockEditing: null
    };
  },
  computed: {
    availabelArticles() {
      let pnt = this;

      if (pnt.currentQuiz.index == 0) {
        pnt.currentQuiz.quizObject = pnt.quizes[pnt.currentQuiz.index];
      }

      let f = $.grep(this.articles, function (obj) {
        return pnt.currentQuiz.quizObject.articles.indexOf(obj.key) >= 0;
      });
      console.log(pnt.currentQuiz.quizObject);
      console.log(f);
      //return this.articles;
      return f;
    },
    currentReadingArticle() {
      if (this._currentReadingArticle == null) {
        this._currentReadingArticle = this.articles[0];
      }
      return this._currentReadingArticle;
      //return this.articles[this.currentReadingArticleIndex];
    },
    textQuizInnerHint(){
      if(this.currentQuiz.quizObject.usersAnswer != null){
        return this.currentQuiz.quizObject.usersAnswer;
      }else{
        let innerHint = '';
        if(this.currentQuiz.quizObject.innerHintList != null){
          $.each(this.currentQuiz.quizObject.innerHintList, function(idx, obj){
            innerHint += obj.hint;
            if((obj.lineBelow != null) && (obj.lineBelow > 0)){
              for(let _i = 0; _i < obj.lineBelow; _i++){
                innerHint += '\n';
              }
            }
          });
        }
        return innerHint;
      }
    }
  },
  methods: {
    nextQuiz() {
      //save this answer
      if (this.thisAnswer == null) {
        //alert("請作答");
        Swal.fire({
          title: '請選擇或填寫答案',
          icon: 'warning',
          confirmButtonText: '繼續作答'
        });
        return;
      }
      this.answers.push(this.thisAnswer);

      let self = this;
      let qnum = (this.currentQuiz.index + 1);
      this.apis.saveAnswer(
        qnum,
        this.thisAnswer,
        function () {
          //go to next quiz
          if (self.currentQuiz.index == self.quizes.length - 1) {
            _isDone = 1;
            //alert("已完成作答");
            Swal.fire({
              title: '已完成本組題作答',
              text: '請點擊下面『下一題組』或『結束測驗』按鈕繼續進行', 
              icon: 'success',
              confirmButtonText: '確定'
            });
            return;
          }
          self.currentQuiz.index++;
          self.currentQuiz.quizObject = self.quizes[self.currentQuiz.index];

          //render cache answer
          //let ifRenderedAnswer =
          self.setUserAnswer2Quiz(self.currentQuiz.index);

          //clean cache
          //this.thisAnswer = null;
          // if(ifRenderedAnswer){
          //     this.thisAnswer = this.answers[this.currentQuiz.index];
          // }else{
          //     this.thisAnswer = null;
          // }
        }
      );
    },
    setUserAnswer2Quiz(quizIndex) {
      //   if (quizIndex <= this.answers.length - 1) {
      //     let answer = this.answers[quizIndex];
      //     let quizObject = this.quizes[quizIndex];
      //     let quizType = quizObject.type;
      //     if (quizType == "singleChoose") {
      //       $.each(quizObject.quiz, function (idx, obj) {
      //         if (idx == answer) {
      //           obj.ifUserChecked = true;
      //         }
      //       });
      //     } else if (quizType == "text") {
      //       quizObject.usersAnswer = answer;
      //     }
      //     //return true;
      //     this.thisAnswer = this.answers[quizIndex];
      //   } else {
      //     // return false;
      //     this.thisAnswer = null;
      //   }
      let self = this;
      self.thisAnswer = null;
      let qnum = quizIndex + 1;
      this.apis.loadAnswer(qnum, function (answer) {
        let quizObject = self.quizes[quizIndex];
        let quizType = quizObject.type;
        if (quizType == "singleChoose") {
          if (answer == null) return;
          let parsedAnswer = (Number(answer.replace('C', '')) - 1);
          $.each(quizObject.quiz, function (idx, obj) {
            if (idx == parsedAnswer) {
              obj.ifUserChecked = true;
            }
          });
        } else if (quizType == "text") {
          quizObject.usersAnswer = answer;
        }
        // //return true;
        // if(self.answers[quizIndex] == undefined){
        //     self.answers.push(answer);
        // }
        // self.thisAnswer = self.answers[quizIndex];
        
      });
    },
    showArticle(obj) {
      console.log(obj);
      obj.ifHighlightToggleButton = false;
      this._currentReadingArticle = obj;
    },
    toggleArticle(articleKey) {
      alert(articleKey);
      let targetArticle = this.articles.find((f) => f.key == articleKey);
      this.showArticle(targetArticle);
    },
    singleChooseClick(evt) {
      console.log(evt.target.value);
      this.thisAnswer = evt.target.value;
    }
  },
  beforeMount() {
    let _data = this.$data;

    this.apis = new Apis();
    this.apis.init({ isDev: _data.ifOnDev });

    // _data.answers = [
    //     '1', '3', '0', '2', '1', '3',
    //     'abc', 'def', 'xxx'
    // ];
    // _data.currentQuiz.quizObject = _data.quizes[_data.currentQuiz.index];

    let urlSearchParams = new URLSearchParams(window.location.search);
    let _qnum = urlSearchParams.getAll("qnum").toString();
    let _ifBlockEditing = urlSearchParams.getAll("ifBlockEditing").toString();

    //set current quiz
    let initIdx = ((_qnum == '') || (_qnum == undefined) || (_qnum == null) || isNaN(_qnum)) ? 0 : (Number(_qnum) - 1);
    _data.currentQuiz.index = initIdx;
    _data.currentQuiz.quizObject = _data.quizes[_data.currentQuiz.index];

    //set if allow editing
    _data.ifBlockEditing = (_ifBlockEditing.toLowerCase() == 'true');


    this.setUserAnswer2Quiz(_data.currentQuiz.index);
  },
});

//app.data.ifOnDev = false;
app.component("blog-holder", Blog);
app.component("frontpage-holder", FrontPage);

app.mount(".exam-body-section");

// export function is_done() {
//   return _isDone;
// }
