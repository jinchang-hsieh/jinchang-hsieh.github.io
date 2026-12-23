var Apis = function () {
  this.config = {
    isDev: false,
    token: null,
    itemSetCode: null
  };

  let self;
  this.init = function (_config) {
    self = this;
    $.extend(true, self.config, _config);
    console.info(`apis init`);
    
    let urlSearchParams = new URLSearchParams(window.location.search);
    let paraToken = urlSearchParams.getAll("token").toString();

    //alert(`paraToken inside(myversion): ${paraToken}`);
    console.log("paraToken inside(myversion): " + paraToken);
    if (paraToken == null || paraToken.length == 0) {
      //alert('no token!!! token給空白');
      //return;
      self.config.token = "";
    } else {
      self.config.token = paraToken;
    }

    let urls = location.href.split("/");
    try {
      console.log(`urls length: ${urls.length}, urls[7]: ${urls[7]}`);
      for (x = 0; x < urls.length; x++) {
        console.log(`urls[${x}]: ${urls[x]}`);
      }

      self.config.itemSetCode = urls[7];
      // if(urls.length < 8){
      //   self.itemSetCode = "abc";
      // }
      //alert(self.itemSetCode);
    } catch (ex) {
      alert(`parsing urls error: ${ex}`);
    }
  };

  this.padWithZero = function(num, targetLength) {
    return String(num).padStart(targetLength, '0');
  }

  this.saveAnswer = function (qnum, anwsersString, okCallback) {
    let student_answer = '';
    if(isNaN(anwsersString)){
      student_answer = anwsersString;
    }else{
      student_answer = `C${self.padWithZero(anwsersString, 2)}`;
    }
    
    // result格式：
    // history: optional
    // answer: 必填
    // result: {
    //   "history": [
    //     { "time": 1669776253445, "value": ["2", "未選擇"] },
    //     { "time": 1669776254647, "value": ["2", "3"] }
    //   ],
    //   "answer": ["2", "3"]
    // }
    
    let result = {
      answer: student_answer
    };
    let resultString = JSON.stringify(result);


    let data2Save = {
      qnum: qnum,
      token: self.config.token,
      result: self.utf8_to_b64(resultString),//self.utf8_to_b64(anwsersString),
      itemsetcode: self.config.itemSetCode,
      student_answer: self.utf8_to_b64(student_answer)//(anwsersString == null) ? null : anwsersString.toString()
      // total_score: 100,
      // student_score: 0,
    };
    if (self.config.isDev) data2Save.resultString = anwsersString;
    console.log(data2Save);

    $.ajax({
      method: "POST",
      url: self.getApiEndpoint().save,
      data: data2Save,
      dataType: "json",
      success: function (data, textStatus, jqXHR) {
        console.log(`save successfully`);
        console.log(data);
        //if (ifShowCompleteMessage != null && ifShowCompleteMessage)
        //if (!self.autoSave) alert("已存檔");
        // if (okCallback != null) {
        //   okCallback(data);
        // }
      },
      error: function (jqXHR, textStatus, errorThrown) {
        console.log(jqXHR);
        console.log(textStatus);
        console.log(errorThrown);
        //if (ifShowCompleteMessage != null && ifShowCompleteMessage)
        //alert("存檔發生錯誤！檢查console.log");
      },
    })
    .always(function (response) {
      console.log("done");
      console.log(response);
      okCallback(null);
    });
  };

  this.loadAnswer = function (qnum, okCallback) {
    let finalAnswer = null;
    $.ajax({
      url: `${self.getApiEndpoint().load}?token=${self.config.token}&itemsetcode=${self.config.itemSetCode}&qnum=${qnum}`,
      method: "get",
      success: function (_data) {
        console.log(_data);
        console.log(_data);
        if (typeof _data === "object") console.log("return object");
        if (typeof _data === "string")
          console.log("return string, need to parse to JSON");
        let data = null;
        if (typeof _data === "string") {
          try {
            data = JSON.parse(_data);
          } catch (_ex) {
            console.log("parsing error");
            console.log(_ex);
          }
        } else if (typeof _data === "object") {
          data = _data;
        } else {
          console.log("data got is not object nor string");
        }
        if (data != null && data.result != null) {
          try {
            let resultParse = self.b64_to_utf8(data.result);
            //anwsers = JSON.parse(b64_to_utf8(data.result));
            console.log(`resultParse: ${resultParse}`);

            if (resultParse === "") {
              //alert(`resultParse is empty, render default quiz`);
              //self.renderAnwserObjectsFromOriginalSetting();
              return;
            }

            //let finalAnswer = null;
            try{
              let resultObject = JSON.parse(resultParse);
              finalAnswer = resultObject.answer;
            }catch(ex2){
              console.log(ex2)
              return;
            }

            //let answer = resultParse;
            // let answer = null;
            // try {
            //   answer = JSON.parse(resultParse);

            //   console.log("answers: ");
            //   console.log(answer);
            // } catch (ex) {
            //   //alert('parse result failed');
            //   console.log("parse result failed");
            //   console.log(ex);
            // }

            //okCallback(answer)
            //okCallback(finalAnswer)
          } catch (ex) {
            let err =
              "解析答案發生錯誤！請檢查console.log, render default quiz";
            console.log(ex);
            console.log(err);
            //alert(err);

          }
        } else {
          console.log("data is null or result is null, render default quiz");
        }
      },
      error: function (jqXHR, textStatus, errorThrown) {
        console.log("call get result api error");
        console.log(textStatus);
      }
    })
      //.done(function (response) {
      .always(function (response) {
        console.log("loadAnswer always");
        console.log(response);
        //finalAnswer = '';
        okCallback(finalAnswer);
      });
  };
  this.getApiEndpoint = function () {
    let api = {
      save: self.config.isDev ? `/Api/Quiz/save` : `/home/exam/write_result.php`,
      load: self.config.isDev ? `/api/quiz/result` : `/home/exam/get_result.php`,
    };
    return api;
  };
  this.utf8_to_b64 = function(str) {
    return window.btoa(unescape(encodeURIComponent(str)));
  }
  
  this.b64_to_utf8 = function(str) {
    return decodeURIComponent(escape(window.atob(str)));
  }
};
