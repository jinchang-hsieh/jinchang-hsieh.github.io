import Blog from "./components/blog.js?v=1";
import RadioChooseStd from './components/quiz-radio-choose-std.js?v=7';
import TextAreaStd from './components/quiz-text-area-std.js?v=8';
var app = Vue.createApp({
  data() {
    return {
      ifOnDev: (AppConfig == null) ? false : AppConfig.ifOnDev, //production evn first
      ifShowUserAnswer: (AppConfig == null) ? false : AppConfig.ifShowAnswer, //production evn first
      currentQuiz: {
        index: 0,
        quizObject: null,
        qnum: null
      },
      _currentReadingArticle: null,
      articles: [
        {
          key: "a",
          layoutCssClass: 'layout-blog',
          url: 'https://knowledge-talk.com/messages-history',
          title: `訊息的記錄`,
          clickTabTitle: `訊息的記錄`,
          publishInfo: `1990.10.10`,
          author: ``,
          ifHighlightToggleButton: false,
          content: `
                    <section>
                      <p>人們很早就想到方法記錄腦海中的想法，不同時期有不同的方法。最早的方法是用<b>繩結</b>方式，以不同的形狀與數量表示不同的事情。再來是用<b>畫圖</b>的方式把想法記錄在岩壁上，這種方式可以將想法表達得更清楚，也能記錄更多訊息。最後是<b>文字書寫</b>的方式，這種記錄方法讓想法更容易和別人分享，成為傳播知識的重要方式。</p>
                      <p>人類記錄想法的方式，隨著時代的進展而在形式上不斷改變。記錄不只是為了將一閃即逝的想法記錄下來，更是為了長久保存以流傳出去。</p>
                    </section>
                        `,
          messageList: null,
          tags: ["記錄", "歷史"],
        },
        {
          key: "b",
          layoutCssClass: 'layout-wikipedia',
          url: 'https://knowledge-talk.com/digital-archive',
          title: `資訊的保存`,
          clickTabTitle: `資訊的保存`,
          publishInfo: `2015.08.10`,
          author: ``,
          ifHighlightToggleButton: true,
          content: `
                    <section>
                      <p>個人電腦發明以來，用來記錄與保存資訊的方式就一直隨時間推陳出新。最早是將訊息存在<b>磁碟片</b>中，就可以在不同的電腦讀取這些訊息。後來發明的<b>行動硬碟</b>，讓人們可以把大量的資料裝在裡面，比起過去能夠備份更多、更大量的資料。<b>雲端技術</b>的發明，將個人電腦裡的記錄全部備份到網路上的伺服器，成為大家可以共享的資訊。</p>
                      <p>從人類發明了電腦之後，資料的保存方式不斷進步與更新。這些技術的改進，讓人們可以將電腦資料更完整的保留下來，並分享出去。</p>
                    </section>
                        `,
          messageList: null,
          tags: ["資訊", "科技"],
        },
      ],
      quizes: [
        {
          title: `根據「訊息的記錄」，記錄方式不斷演化後帶來的便利性，下列哪一個選項<b><u>未提到</u></b>？`,
          articles: ['a'],
          type: "radio-choose-std",
          ifHideOptionItemNumber: true,
          quiz: [
            { ifRightAnswer: false, text: `能記錄更多訊息` },
            { ifRightAnswer: false, text: `表達想法更清楚` },
            { ifRightAnswer: false, text: `訊息傳遞更方便` },
            { ifRightAnswer: true, text: `記錄訊息更省時` },
          ],
        },
        {
          title: `根據「訊息的記錄」，記錄方式的演變過程，下列何者正確？`,
          articles: ['a'],
          type: "radio-choose-std",
          ifHideOptionItemNumber: true,
          quiz: [
            { ifRightAnswer: false, text: `由今至古，分別是：腦海→岩壁→紙張` },
            { ifRightAnswer: false, text: `由今至古，分別是：紙張→腦海→岩壁` },
            { ifRightAnswer: true, text: `由古至今，分別是：繩結→畫圖→文字書寫` },
            { ifRightAnswer: false, text: `由古至今，分別是：繩結→文字書寫→畫圖` },
          ],
        },
        {
          leadingText: `請點擊『資訊的保存』開始閱讀第二篇文章。`,
          title: `「時間式」的文章，會按照時間發生的先、後順序來安排段落內容。根據「訊息的記錄」和「資訊的保存」兩篇文章，下列哪個選項的描述方式比較符合「<b>時間式</b>」？`,
          articles: ['a', 'b'],
          type: "radio-choose-std",
          ifHideOptionItemNumber: true,
          quiz: [
            { ifRightAnswer: false, text: `從人類發明了電腦之後，資料的保存方式不斷進步與更新。` },
            { ifRightAnswer: false, text: `人們很早就想到方法記錄腦海中的想法，不同時期有不同的方法。` },
            { ifRightAnswer: false, text: `記錄不只是為了將一閃即逝的想法記錄下來，更是為了長久保存以流傳出去。` },
            { ifRightAnswer: true, text: `最早將訊息存在磁碟片中，就可以在不同電腦讀取訊息。後來發明行動硬碟，讓人們可以把大量的資料裝在裡面。` },
          ],
        },
        {
          title: `根據「訊息的記錄」和「資訊的保存」兩篇文章，作者<b><u>共同主要目的</u></b>為下列何者？`,
          articles: ['a', 'b'],
          type: "radio-choose-std",
          ifHideOptionItemNumber: true,
          quiz: [
            { ifRightAnswer: false, text: `強調資訊保存的重要性` },
            { ifRightAnswer: true, text: `說明資訊留存的發展過程` },
            { ifRightAnswer: false, text: `比較不同資訊傳遞方法的優劣` },
            { ifRightAnswer: false, text: `說明科技進步對訊息保存影響` },
          ],
        },
        {
          title: `在「訊息的記錄」一開始，作者提到「人們很早就想到方法記錄腦海中的想法，不同時期有不同的方法」；在「資訊的保存」一開始，作者提到「個人電腦發明以來，用來記錄與保存訊息的方式就一直推陳出新」。根據這兩篇文章，請問這些訊息記錄或保存方式主要的「<b>相異點或不同點</b>」為何？請從文內舉例，用自己的話說明。<br><br><span class="text-muted small">參考句型：兩篇文章所提到的訊息保存方式，最大不同點是…</span>`,
          articles: ['a', 'b'],
          type: "text-area-std",
          quiz: [
            { text: `` },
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
  },
  methods: {
    nextQuiz(exportableAnswer, parseableAnswer) {
      //save this answer
      this.thisAnswer = exportableAnswer;
      if ((this.thisAnswer == null) || (this.thisAnswer == '')) {
        //alert("請作答");
        Swal.fire({
          title: '請選擇或填寫答案',
          icon: 'warning',
          confirmButtonText: '繼續作答'
        });
        return;
      }
      console.log(this.thisAnswer);
      this.answers.push(this.thisAnswer);


      let self = this;
      //let qnum = (this.currentQuiz.index + 1);
      this.currentQuiz.qnum = (this.currentQuiz.index + 1);
      this.apis.saveAnswer(
        this.currentQuiz.qnum,
        this.thisAnswer,
        parseableAnswer, 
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
          self.currentQuiz.qnum++;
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
      let self = this;
      let quizObject = self.quizes[quizIndex];
      let quizType = quizObject.type;
      self.thisAnswer = (quizType == "singleSelectFromTable") ? '' : null;
      //quizObject.usersAnswer = self.thisAnswer;
      let qnum = quizIndex + 1;
      this.apis.loadAnswer(qnum, function (answer, resultObject) {

        quizObject.usersAnswerObject = resultObject;
        quizObject.finalAnswer = answer;
        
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
    },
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
    _data.currentQuiz.qnum = (_data.currentQuiz.index + 1);
    _data.currentQuiz.quizObject = _data.quizes[_data.currentQuiz.index];

    //set if allow editing
    _data.ifBlockEditing = (_ifBlockEditing.toLowerCase() == 'true');

    console.log(`load answer: currentQuiz.qnum: ${_data.currentQuiz.qnum}, currentQuiz.index: ${_data.currentQuiz.index}`);
    this.setUserAnswer2Quiz(_data.currentQuiz.index);
  },
});

//app.data.ifOnDev = false;
app.component("blog-holder", Blog);
app.component('radio-choose-std', RadioChooseStd);
app.component('text-area-std', TextAreaStd);


app.mount(".exam-body-section");

// export function is_done() {
//   return _isDone;
// }
