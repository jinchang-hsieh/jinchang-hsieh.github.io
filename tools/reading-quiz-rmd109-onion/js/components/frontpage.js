// const a = 1
// export default a;
export default {
    props: {
      title:String,
      author:String,
      publishInfo:String,
      content:String,
      cardList: Array, 
      summary: String,
      keyVisionBannerPath: String,
    },
    template: `
      <div class="blog-cont cont-green">
        <div class="banner">
          <div class="banner-title">
            <div>{{author}}</div>
            <!--<div class="small">Regeneration Technology</div>-->
          </div>
          <img class="w-100" :src="keyVisionBannerPath" alt="">
        </div>

        <section class="text-center">
          <div class="sub-title font-weight-bold text-left">{{title}}</div>
          <p class="font-weight-bold text-left">{{content}} </p>

          <div class="row mt-5 mb-3 d-flex justify-content-center">
            <div class="col-lg-3 col-md-6" v-for="(item, i) in cardList" :key="i">
              <div class="card card-button" :class="{'active': cardData?.title === item.title}" @click="modalBtn(item)">
                <div class="card-img-top">
                  <div class="embed-responsive embed-responsive-1by1">
                    <img class="embed-responsive-item" :src="item.img"></img>                
                    <!--<span class="text-muted small" v-html="item.from"></span>-->
                  </div>
                </div>
                <div class="card-body text-left">  
                  <h5 class="card-title" v-html="item.title"></h5>
                  <p class="card-text text-muted" v-html="item.subTitle"></p>
                </div>
              </div>
            </div>
          </div>
          <p class="font-weight-bold text-left">{{summary}} </p>
        </section>

      </div>

      <!-- Modal start-->
      <div class="modal" id="card-modal" tabindex="-1" role="dialog" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered modal-lg" role="document">
          <div class="modal-content" v-if="(cardData != null)">
            <div class="modal-header bg-teal text-white">
              <h5>{{cardData.title}}</h5>
              <button type="button" class="close" data-bs-dismiss="modal" aria-label="Close">
                <span aria-hidden="true">&times;</span>
              </button>
              
            </div>
            <div class="modal-body">
              <div class="row">
                <div class="col-lg-5 mb-3 text-center">
                  <img class="w-100 rounded" :src="cardData.img" alt="">                
                  <span class="text-muted small" v-html="cardData.from" @click="$event.preventDefault()"></span>
                </div>
              <div class="col">
                <p v-html="cardData.text"></p>
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- Modal end-->
    `,
    data: function () {
      return {
          cardCount: (this.cardList == null) ? 0 : this.cardList.length, 
          cardData: null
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
        modalBtn: function(_cardData){
          this.cardData = _cardData;
          $('#card-modal').modal('show');
        }
    }
  };