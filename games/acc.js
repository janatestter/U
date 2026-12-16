$(document).ready(function() {
	$('#accordeon .acc-head').on('click', f_acc);

});

function f_acc(){
	//$('#accordeon .ac-body').slideUp(1000);
	$('#accordeon .acc-body').not( $(this).next()   ).slideUp(500);
	$(this).next().slideToggle(700);
	$('#accordeon .acc-head .lbls').not( $(this)).css({"border":"1px solid red"});
	$(this).children("img").css({"border":"1px solid fuchsia"});
	
	var clr=($(this).children("img").attr("src") === "dva.png")?"navy":"red";

	var bclr=($(this).children("img").attr("src") === "dva.png")?"lavender":"gold";
	var ris=($(this).children("img").attr("src") === "dva.png")?"raz.png":"dva.png";
	
		$('#accordeon .acc-head .lbls').not( $(this)).attr({"src":"raz.png"});
	$(this).children("img").attr({"src":ris});
	
$('#accordeon .acc-head').css({"backgroundColor":bclr,"color":clr});
$('#accordeon .acc-head').not( $(this) ).css({"backgroundColor":"lavender","color":"navy"});

$('#accordeon .acc-body').css({"backgroundColor":"gray","color":"red"});
$('#accordeon .acc-body').not( $(this) ).css({"backgroundColor":"#EEE8AA","color":"blue"});

	}