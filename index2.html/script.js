// list形式にする
var elements = document.querySelectorAll('.bf');

// 2. 取ってきた要素を 1つずつ el に入れて {} を実行
elements.forEach(function (el) {   //pythonでいう「for el in elements:」

  // 3. el をクリックするたび {} を実行
  el.addEventListener('click', function () {

    el.style.left = Math.floor(Math.random() * 800) + 'px'; 
    el.style.top = Math.floor(Math.random() * 400) + 'px';  

  });

});
var fooElements = document.querySelectorAll('.foo');

fooElements.forEach(function (fooEl) {

  fooEl.addEventListener('click', function () {

    var minLeft = 490; 
    var maxLeft = 780;  
    var randomLeft = Math.floor(Math.random() * (maxLeft - minLeft + 1)) + minLeft;

    var minTop = 220;  
    var maxTop = 320;   
    var randomTop = Math.floor(Math.random() * (maxTop - minTop + 1)) + minTop;
    fooEl.style.left = randomLeft + 'px';
    fooEl.style.top = randomTop + 'px';

  });

});