 jQuery(function($){
	$('#accordeon .acc-head').on('click', f_acc);

});

function f_acc(){
	//$('#accordeon .ac-body').slideUp(1000);
	$('#accordeon .acc-body').not( $(this).next()   ).slideUp(500);
	$(this).next().slideToggle(700);
	$('#accordeon .acc-head .lbls').not( $(this)).css({"border":"1px solid red"});
	$(this).children("img").css({"border":"1px solid fuchsia"});
	
	var clr=($(this).children("img").attr("src") === "phones_M_files/dva.png")?"navy":"red";

	var bclr=($(this).children("img").attr("src") === "phones_M_files/dva.png")?"lavender":"gold";
	var ris=($(this).children("img").attr("src") === "phones_M_files/dva.png")?"phones_M_files/raz.png":"phones_M_files/dva.png";
	
		$('#accordeon .acc-head .lbls').not( $(this)).attr({"src":"phones_M_files/raz.png"});
	$(this).children("img").attr({"src":ris});
	
$('#accordeon .acc-head').css({"backgroundColor":bclr,"color":clr});
$('#accordeon .acc-head').not( $(this) ).css({"backgroundColor":"lavender","color":"navy"});

$('#accordeon .acc-body').css({"backgroundColor":"gray","color":"red"});
$('#accordeon .acc-body').not( $(this) ).css({"backgroundColor":"#EEE8AA","color":"blue"});
	}