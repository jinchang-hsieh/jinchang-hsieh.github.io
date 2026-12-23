// const a = 1
// export default a;
export default {
    props: {
      title:String,
      publishInfo:String,
      content:String,
      cardList: Array, 
    },
    template: `
        <h3>
            {{title}}
        </h3>

                    
        <div class="card">
          <div class="card-header" 
              data-bs-toggle="collapse" href="#messageContent" role="button" aria-expanded="false" aria-controls="messageContent"> 發表意見
          </div>

          <div class="collapse show" id="messageContent">
            <div class="card-body">
              
              <hr>
              <div class="d-flex align-items-center justify-content-between mb-3">
                <div>
                  <img class="mr-2" src="./assets/img/svg/comment.svg" />
                  所有討論（{{messageCount}}）
                </div>
                <button class="btn btn-info">登入</button>
              </div>

              <div class="card card-body mb-2" v-for="cardItem in cardList" key="msgItem.id">
                <div class="d-flex justify-content-between mb-3">
                  <div class="article-note">
                    <div class="face"><img src="{{cardItem.imgUrl}}" alt=""></div>
                    <p> <strong>{{cardItem.title}}</strong> {{cardItem.imgUrl}}</p>
                  </div>
                  <button class="btn btn-sm btn-outline-secondary text-muted">回覆</button>
                </div>
                <p>{{cardItem.content}}
                </p>
              </div>


            </div>
          </div>
        
      </div>

    `,
    data: function () {
      return {
          cardCount: (this.cardList == null) ? 0 : this.cardList.length, 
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
        
    }
  };