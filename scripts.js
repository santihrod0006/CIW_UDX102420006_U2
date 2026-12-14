console.log("Verificar Funcionamiento");

$(document).ready(function(){
    let gventas=$("#gventas");
    let ginvent=$("#ginvent");
    let grend=$("#grend");
    let TS1=$("#TS1");
    let TS2=$("#TS2");
    let TS3=$("#TS3");
    let CV=$("#CV");
    let CI=$("#CI");
    let CR=$("#CR");
    gventas.hide();
    ginvent.hide();
    grend.hide();
    TS1.hide();
    TS2.hide();
    TS3.hide();
    CV.hide();
    CI.hide();
    CR.hide();

    CV.css({
        "background-color":"white",
        "border":"2px solid black",
    });
    CI.css({
        "background-color":"white",
        "border":"2px solid black",
    });
    CR.css({
        "background-color":"white",
        "border":"2px solid black",
    });

    $("#ventas").click(function(){
        gventas.fadeIn();
        TS1.fadeIn();
    })
    $("#invent").click(function(){
        ginvent.fadeIn();
        TS2.fadeIn();
    })
    $("#rend").click(function(){
        grend.fadeIn();
        TS3.fadeIn();
    })

    TS1.on("keydown", function(event){
        gventas.fadeOut();
        TS1.fadeOut();
    });
    TS1.on("click", function(){
        TS1.trigger("keydown");
    });
    TS2.on("keydown", function(event){
        ginvent.fadeOut();
        TS2.fadeOut();
    });
    TS2.on("click", function(){
        TS2.trigger("keydown");
    });
    TS3.on("keydown", function(event){
        grend.fadeOut();
        TS3.fadeOut();
    });
    TS3.on("click", function(){
        TS3.trigger("keydown");
    });

    gventas.on("mouseenter", function(){
        CV.fadeIn();
    }).on("mouseleave", function(){
        CV.fadeOut();
    });
    ginvent.on("mouseenter", function(){
        CI.fadeIn();
    }).on("mouseleave", function(){
        CI.fadeOut();
    });
    grend.on("mouseenter", function(){
        CR.fadeIn();
    }).on("mouseleave", function(){
        CR.fadeOut();
    });
});
