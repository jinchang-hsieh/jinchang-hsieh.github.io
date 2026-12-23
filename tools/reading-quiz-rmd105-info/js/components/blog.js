// const a = 1
// export default a;
export default {
    props: {
      title:String,
      publishInfo:String,
      content:String,
      author:String, 
      messageBoard:String,
      isOpen:{
          type: Boolean, 
          default: true
      }, 
      messageList: Array, 
      tags: Array, 
      currentQuiz: Object
    },
    template: `
        <h3>
            {{title}}
        </h3>
        <div class="article-note my-2">
        <div class="face">
            <img src="./assets/img/svg/face.svg" alt="" />
            {{author}}
        </div>
        <p>{{publishInfo}}</p>
        </div>
        <hr />
        <div class="tags">
            <img class="small" src="./assets/img/svg/tag.svg" alt="" />
            <!--<span class="badge">演化論 (3)</span>
            <span class="badge">達爾文 (17)</span>
            <span class="badge">宇宙 (36)</span>-->
            <span class="badge" v-for="tag in tags">{{tag}}</span>
        </div>

        <placeholder v-html="content">

        </placeholder>

                    
        <div class="card messageBoard">
        <div class="card-header" 
            @click="messageBoardIsOpen = !messageBoardIsOpen"
            data-bs-toggle="collapse" href="#messageContent" role="button" aria-expanded="false" aria-controls="messageContent"> 發表意見
          <button 
            class="btn btn-sm btn-light msg-btn" 
          >
            <img src="./assets/img/svg/up-icon.svg" v-show="messageBoardIsOpen" alt="up">
            <img src="./assets/img/svg/down-icon.svg" v-show="!messageBoardIsOpen" alt="down">
          </button>
        </div>

        <div class="collapse show" id="messageContent">
          <div class="card-body">
            <div class="d-flex align-items-center justify-content-between">
              <p class="small text-muted mb-0 mr-3">想說什麼:</p>
              <div class="btns">
                <button type="button" class="btn btn-sm btn-outline-primary">
                  <img class="small" src="./assets/img/svg/face1.svg" alt="">
                  開心</button>
                <button type="button" class="btn btn-sm btn-outline-primary">
                  <img class="small" src="./assets/img/svg/face2.svg" alt="">
                  難過</button>
              </div>
            </div>

            <hr>
            <div class="d-flex align-items-center justify-content-between mb-3">
              <div>
                <img class="mr-2" src="./assets/img/svg/comment.svg" />
                所有討論（{{messageCount}}）
              </div>
              <button class="btn btn-info">登入</button>
            </div>

            <div class="card card-body mb-2" v-for="msgItem in messageList" key="msgItem.id">
              <div class="d-flex justify-content-between mb-3">
                <div class="article-note">
                  <div class="face"><img src="./assets/img/svg/face.svg" alt=""></div>
                  <p> <strong>{{msgItem.userName}}</strong> {{msgItem.issueDate}}</p>
                </div>
                <button class="btn btn-sm btn-outline-secondary text-muted">回覆</button>
              </div>
              <p>{{msgItem.message}}
                <a v-if="ifShowLink(msgItem.extraLink)" @click="toggleArticle(msgItem.extraLink.articleKey)">
                    {{msgItem.extraLink.caption}}
                </a>
              </p>
            </div>

          </div>
        </div>
        
      </div>

    `,
    data: function () {
      return {
          messageBoardIsOpen: this.isOpen, 
          messageCount: (this.messageList == null) ? 0 : this.messageList.length, 
      };
    },
    // computed: {
    //     ifShow: function(k){
    //         console.log(k);
    //         return false;
    //     }
    // }, 
    methods: {
        // toggleMessage: function(){
        //     //alert('a');
        //     this.messageBoardIsOpen = !this.messageBoardIsOpen;
        // }, 
        ifShowLink: function(extraLink){
            console.log(extraLink);
            if(
                (extraLink != null) 
                && (this.currentQuiz.articles.indexOf(extraLink.articleKey) >= 0)
                )
                return true;
            else{
                return false;
            }
        },
        toggleArticle: function(articleKey){
            this.$emit('toggle-article', articleKey);
        }
    }
  };