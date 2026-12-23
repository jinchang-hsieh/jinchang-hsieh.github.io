import Blog from "./components/blog.js";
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
          title: `口罩罩不罩`,
          url: 'https://breaking-new.com/blog/mask-or-not',
          publishInfo: `發表於2022.05.20，上午10：15`,
          author: `熱愛運動的大偉`,
          ifHighlightToggleButton: false,
          content: `
                    <section>
                    <!--[1]-->呼呼呼！呼呼呼！因為口罩的阻隔，呼出的熱氣出不去，新鮮的空氣進不來，讓人喘不過氣；汗水從我的額頭流下，口罩微微滲出的熱氣讓眼鏡起霧，不僅看不清前方，也讓我對眼前的人感到陌生。戴著口罩讓熱愛運動的我深感不便。我想念沒戴口罩時，暢通無阻、深吸口氣的舒暢；我想念沒戴口罩時，人與人面對面，沒有遮擋的親密。
                    </section>

                    <section><!--[2]-->為了預防病毒，所有的人外出都得戴口罩？所有人都戴著口罩，會讓人有一種錯誤的安全感，以為大家都戴著口罩，所以病毒被我們「拒之門外」！人人戴上口罩反而容易輕忽大意，以為戴上口罩就萬無一失。實際上，除了咳嗽、打噴嚏噴飛出來的病毒外，當我們手摸到門把、桌面上的病毒，再接觸到我們的口鼻，也是有感染的機會。口罩罩不罩？健康的人何必戴口罩！洗手清除病毒和消毒環境才是預防之道！
                    </section>

                    <section><!--[3]-->為了預防病毒，所有的人外出都得戴口罩？一堆人搶口罩、囤積口罩，卻常見口罩戴下巴、口罩掛耳朵的人。醫療資源有限，我們應該針對性的預防，讓資源留給更需要的人，如感染、生病、體弱的人。而且，人人應該有健康自主管理的意識，需要時才戴口罩。染病的人應該戴口罩，保護他人；染病的人應該待在家，而非外出散播病毒。口罩罩不罩？健康的人何必戴口罩！從個人做起，建立自主管理的意識，才是健康之道！
                    </section>
                        `,
          tags: ["防疫生活"],
          messageList: null,
        },
        {
          key: "b",
          title: `疫情籠「罩」下的自由`,
          url: 'https://breaking-new.com/blog/freedom-under-pandemic',
          publishInfo: `發表於2022.06.08，下午02：45`,
          author: `二寶媽媽`,
          ifHighlightToggleButton: true,
          content: `
                    <section>
                    <!--[1]-->因為COVID-19疫情的爆發，我的生活整個打亂。原本到公司上班，現在居家上班；兩個小孩，一個幼稚園、一個小學四年級，學校從實體課程改成線上教學。八十歲的奶奶，體弱多病，時常進出醫院。因為疫情的搗亂，消毒、防疫，種種的改變與忙亂，讓人分身乏術。
                    </section>
                    <section>
                    <!--[2]-->病毒沒有分男女、年齡，你我都有可能感染，但是對於小孩、老人這些體弱的人威脅更大。我知道，戴口罩並非百分百有效，但是口罩即使無法絕對預防，也能降低風險。因此，人人戴著口罩外出，讓我更加安心。小孩可以開心的在公園和朋友遊玩，即使戴著口罩不方便，但是阻止不了外出的樂趣；老人進出醫院，口罩也添加了保障，阻隔這些看不見、摸不到的病毒。健康的人可能無所畏懼，但是人人戴口罩，至少能減少他們染病的風險。
                    </section>
                    <section>
                    <!--[3]-->一些無症狀感染者，可能不知道自己已經感染，發現之前，可能已經散播病毒，而強制人人戴口罩，能有效阻止這個漏洞。來到人潮擁擠的地方，面對那麼多的不特定對象，我們不知道誰是生病的人，咳嗽、打噴嚏，乃至呼吸，面對無處不在的病毒，人人戴口罩，至少能有效降低病毒的數量，減少病毒傳染的風險。我們渴望自由，但是外面病毒肆虐。即使口罩禁令限制人的自由，但是在疫情籠罩之下，口罩也提供我們在病毒環境中安然行走的自由。
                    </section>
                    `,
          messageList: null,
          tags: [],
        },
      ],
      quizes: [
        {
          title: `在「<b><u>口罩罩不罩</u></b>」一文第一段，提到了一些對於「戴口罩」的看法。下列哪一項是「<b><u>大偉</u></b>」的看法?`,
          articles: ["a"],
          type: "singleChoose",
          quiz: [
            {
              ifRightAnswer: false,
              text: `能提昇運動效率`,
            },
            {
              ifRightAnswer: true,
              text: `讓人與人關係更加疏離`,
            },
            {
              ifRightAnswer: false,
              text: `能將所有病毒拒在門外`,
            },
            {
              ifRightAnswer: false,
              text: `讓人與人無法面對面說話`,
            },
          ],
        },
        {
          title: `在「<b><u>口罩罩不罩</u></b>」一文第二段，作者表示「除了咳嗽、打噴嚏噴飛出來的病毒之外，當我們手摸到門把、桌面上的病毒，再接觸到我們的口鼻，也是有感染的機會。」下面哪個選項<b><u>不是</u></b>作者表達的想法?`,
          articles: ["a"],
          type: "singleChoose",
          quiz: [
            {
              ifRightAnswer: true,
              text: `手盡量少碰觸門把、桌面`,
            },
            {
              ifRightAnswer: false,
              text: `生活環境中病毒無處不在`,
            },
            {
              ifRightAnswer: false,
              text: `戴口罩並非萬能的防疫之道`,
            },
            {
              ifRightAnswer: false,
              text: `病毒不是只有一種傳染途徑`,
            },
          ],
        },
        {
          leadingText: `可點擊『疫情籠「罩」下的自由』閱讀第2篇文章`,
          title: `在「<b><u>疫情籠「罩」下的自由</u></b>」一文第二段，作者提到「人人戴口罩，至少能減少<b><u>他們</u></b>染病的風險。」「他們」指的是下列哪一類人?`,
          articles: ["a", "b"],
          type: "singleChoose",
          quiz: [
            {
              ifRightAnswer: false,
              text: `無所畏懼的人`,
            },
            {
              ifRightAnswer: false,
              text: `無症狀感染者`,
            },
            {
              ifRightAnswer: false,
              text: `健康的人`,
            },
            {
              ifRightAnswer: true,
              text: `體弱的人`,
            },
          ],
        },
        {
          title: `根據「<b><u>口罩罩不罩</u></b>」和「<b><u>疫情籠「罩」下的自由</u></b>」的內容，兩位作者對於預防疫情的<b><u>共通看法</u></b>為下列何者?`,
          articles: ["a", "b"],
          type: "singleChoose",
          quiz: [
            {
              ifRightAnswer: true,
              text: `預防病毒傳播是所有人的責任`,
            },
            {
              ifRightAnswer: false,
              text: `要求所有人外出戴口罩與勤洗手`,
            },
            {
              ifRightAnswer: false,
              text: `戴口罩能完全阻斷病毒的傳播途徑`,
            },
            {
              ifRightAnswer: false,
              text: `戴口罩的預防效果優於洗手、消毒`,
            },
          ],
        },
        {
          title: `依據「<b><u>口罩罩不罩</u></b>」和「<b><u>疫情籠「罩」下的自由</u></b>」，兩位作者撰寫文章的<b><u>主要目的</u></b>為何?`,
          articles: ["a", "b"],
          type: "singleChoose",
          quiz: [
            {
              ifRightAnswer: false,
              text: `分享個人預防病毒的方法`,
            },
            {
              ifRightAnswer: false,
              text: `說明戴口罩對生活的影響`,
            },
            {
              ifRightAnswer: false,
              text: `解釋病毒感染的傳播途徑`,
            },
            {
              ifRightAnswer: true,
              text: `表達對強制戴口罩的想法`,
            },
          ],
        },
        {
          title: `根據「<b><u>口罩罩不罩</u></b>」和「<b><u>疫情籠「罩」下的自由</u></b>」，兩位作者對於「<b><u>健康的人</u></b>」是否要「<b><u>戴口罩</u></b>」的看法為何?請從文內分別舉例，經比較，用自己的話說明兩位作者想法的相似或相異點。`,
          articles: ["a", "b"],
          type: "text",
          quiz: [
            {
              text: `參考句型：大偉對於「健康的人戴口罩」的看法是…；二寶媽媽對於「健康的人戴口罩」的看法是…。兩位作者看法相似或相異的是…。`,
            },
          ],
        },
        {
          leadingText: `以下兩題為相關題，可一併閱讀回答`,
          title: `7-1：在「<b><u>口罩罩不罩</u></b>」和「<b><u>疫情籠「罩」下的自由</u></b>」中，兩位作者對於是否「人人戴口罩」，分別有自己的想法。兩位作者的想法為何?請從文內內容或例子，用自己的話說明。<br>
                    7-2：在上述基礎下，哪一位作者的想法，最能說服你?請從上述內容，經比較、分析，用自己的話說明。
                    `,
          articles: ["a", "b"],
          type: "text",
          quiz: [
            {
              text: `參考範例：第一篇作者大偉認為……；第二篇作者二寶媽媽認為……。我認為……的想法比較能說服我，因為……`,
            },
          ],
          innerHintList: [
            {hint: `7-1：`, lineBelow: 3},
            {hint: `7-2：`, lineBelow: 0},
          ],
        },
      ],
      answers: [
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
      return f;
    },
    currentReadingArticle() {
      if (this._currentReadingArticle == null) {
        this._currentReadingArticle = this.articles[0];
      }
      return this._currentReadingArticle;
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

          self.setUserAnswer2Quiz(self.currentQuiz.index);
        }
      );
    },
    setUserAnswer2Quiz(quizIndex) {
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

app.component("blog-holder", Blog);

app.mount(".exam-body-section");
