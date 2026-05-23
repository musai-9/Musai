//B.슬라이드(fade)
setInterval("ag()",3000);
function ag(){
    $(".slide li:first").fadeOut(function(){
        $(this).appendTo(".slide ul").fadeIn();
    });
};


$(function(){

    //A.개별하위메뉴
    $(".gnb>li>a").on("mouseover",function(){
        $(".gnb>li>ul").stop().slideUp();
        $(this).next().slideDown();
    });

    $(".gnb>li>ul").on("mouseleave",function(){
        $(".gnb>li>ul").stop().slideUp();
    });

    //C.레이어팝업
    $(".notice tr:first a").on("click",function(){
        $(".popup").stop().fadeIn();
    });

    $(".popup button").on("click",function(){
        $(".popup").stop().fadeOut();
    });
    
});