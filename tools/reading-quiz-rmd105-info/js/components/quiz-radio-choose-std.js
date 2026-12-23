// const a = 1
// export default a;
export default {
  props: {
    // quizTitle:String,
    quizNumber: Number,
    // quiz: Array,
    quizObject: Object,
    ifBlockEditing: Boolean,
    ifLastQuiz: Boolean,
    ifOnDev: Boolean
  },
  template: `
  
    <p class="text-light">
      {{quizNumber}}. <span v-html="quizTitle"></span>
    </p>

    <ul class="list-group">
      <li v-for="(item, idx) in quizList" class="list-group-item" key="item.text">
        <div class="form-check">
          <input
            class="form-check-input"
            type="radio"
            
            v-bind:id="'quiz'+idx" 
            name="quiz" 
            v-bind:value="(idx + 1)" 
            @click="singleChooseClick($event)" 
            :checked="(item.ifUserChecked)"
          />
          <label class="form-check-label" v-bind:for="'quiz'+idx">
            <span v-if="!ifHideOptionItemNumber">{{(idx+1)}}</span> <span v-html="item.text"></span>
          </label>
        </div>
      </li>
    </ul>

    <button class="btn btn-lg btn-info btn-block my-3" @click="saveAnswer()" v-if="!ifBlockEditing">
      {{(ifLastQuiz) ? "完成作答" : "下一題"}}
    </button>
    {{((ifOnDev) ? student_answer : '')}}
  

  `,
  data: function () {
    return {
      pickedAnswer: null,
      quizTitle: this.quizObject.title,
      ifHideOptionItemNumber: (this.quizObject.ifHideOptionItemNumber == true),
      // , quizNumber: 1
      // , quizTitle: 'ABC'
      // , ifBlockEditing: false
      // , quiz: [
      //   {
      //     ifRightAnswer: false,
      //     text: `補貼在地居民的日常生活`,
      //   },
      //   {
      //     ifRightAnswer: false,
      //     text: `動物被天燈鐵絲纏繞致死`,
      //   },
      //   {
      //     ifRightAnswer: false,
      //     text: `天燈殘骸造成的環境汙染`,
      //   },
      //   {
      //     ifRightAnswer: true,
      //     text: `天燈餘火常引發週遭火災`,
      //   },
      // ]
    };
  },
  computed: {
    //     ifShow: function(k){
    //         console.log(k);
    //         return false;
    //     }
    quizList: function () {
      // let newQuiz = this.quiz;
      // newQuiz[0].ifUserChecked = true;
      // return newQuiz;
      let thisQuizList = this.quizObject.quiz;

      //解析答案綁回畫面
      if (this.quizObject.usersAnswerObject != null) {
        let userPickedIndex =
          Number(this.quizObject.usersAnswerObject.parseableAnswer) - 1;
        $.each(thisQuizList, function (idx, obj) {
          obj.ifUserChecked = idx == userPickedIndex;
        });
      }
      //thisQuizList[1].ifUserChecked = true;
      return thisQuizList;
    },
    //驗證
    student_answer: function(){
      if (this.quizObject.finalAnswer != null) {
        return this.quizObject.finalAnswer;
      }else{
        return null;
      }
    }
  },
  methods: {
    singleChooseClick(evt) {
      console.log(evt.target.value);
      this.pickedAnswer = evt.target.value;
    },
    saveAnswer: function () {
      console.log(this.quizObject.quiz);
      console.log(this.pickedAnswer);
      //let _pickedAnswer = this.pickedAnswer;
      // let qPickedItem = $.grep(this.quizObject.quiz, function(obj, idx){
      //   return(_pickedAnswer == (idx + 1));
      // });
      // let exportableAnswer = null;
      // if(qPickedItem.length > 0){
      //   exportableAnswer = '錯誤';
      //   let pickedItem = qPickedItem[0];
      //   console.log(pickedItem);
      //   if(pickedItem.ifRightAnswer){
      //     exportableAnswer = '正確';
      //   }
      // }
      // console.log(exportableAnswer);

      //組答案移到component裡
      let student_answer = null;
      let parseableAnswer = null;
      if (this.pickedAnswer != null) {
        student_answer = `C${padWithZero(this.pickedAnswer, 2)}`;
        parseableAnswer = this.pickedAnswer;
      }
      this.$emit("save-answer", student_answer, parseableAnswer);
    },
  },
  // , mounted() {
  //   alert(`the component is now mounted.`)
  // }
};
