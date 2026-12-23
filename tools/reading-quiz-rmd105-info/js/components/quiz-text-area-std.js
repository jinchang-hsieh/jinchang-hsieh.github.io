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
  },
  template: `
  
    <p class="text-light">
      <span v-if="!ifHideQuestionNumber">{{quizNumber}}.</span> <span v-html="quizTitle"></span>
    </p>

    <textarea class="form-control" 
      @input="singleChooseClick($event)" 
      :key="quizObject.index" 
      :style="{'min-height': textAreaHeight}"
      :placeholder="answerBlockHint">{{answerBlockText}}</textarea>
          

    <button class="btn btn-lg btn-info btn-block my-3" @click="saveAnswer()" v-if="!ifBlockEditing">
      {{(ifLastQuiz) ? "完成作答" : "下一題"}}
    </button>
  

  `,
  data: function () {
    return {
      pickedAnswer: null,
      quizTitle: this.quizObject.title,
      textAreaHeight: ((this.quizObject.textAreaHeight == null) ? '200px' : this.quizObject.textAreaHeight), 
      ifHideQuestionNumber: (this.quizObject.ifHideQuestionNumber == true),
    };
  },
  computed: {
    answerBlockHint: function(){
      let txt = "";
      if (this.quizObject.innerHintList != null) {
        $.each(this.quizObject.innerHintList, function (idx, obj) {
          txt += obj.hint;
          if (obj.lineBelow != null && obj.lineBelow > 0) {
            for (let _i = 0; _i < obj.lineBelow; _i++) {
              txt += "\n";
            }
          }
        });
      }
      return txt;
    },
    answerBlockText: function () {
      //return 'a';
      //解析答案綁回畫面
      let txt = "";
      if (this.quizObject.usersAnswerObject != null) {
        txt = this.quizObject.usersAnswerObject.parseableAnswer;
      } 
      // else {
      //   if (this.quizObject.innerHintList != null) {
      //     $.each(this.quizObject.innerHintList, function (idx, obj) {
      //       txt += obj.hint;
      //       if (obj.lineBelow != null && obj.lineBelow > 0) {
      //         for (let _i = 0; _i < obj.lineBelow; _i++) {
      //           txt += "\n";
      //         }
      //       }
      //     });
      //   }
      // }
      //thisQuizList[1].ifUserChecked = true;
      return txt;
    },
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
