 jQuery(function($){
	$('#accordeon .acc-head').on('click',  { name: "0" }, f_acc);
		$('#accordeon1 .acc-head').on('click',  {  name: "1"}, f_acc);
});

function f_acc(event){
	var imacc=(event.data.name=="0")?'#accordeon':'#accordeon1';
	//$('event.data.name .ac-body').slideUp(1000);
	$(imacc+' .acc-body').not( $(this).next()   ).slideUp(500);
	$(this).next().slideToggle(700);
	$(imacc+' .acc-head .lbls').not( $(this)).css({"border":"1px solid red"});
	$(this).children("img").css({"border":"1px solid fuchsia"});
	
	var clr=($(this).children("img").attr("src") === "../suretter/dva.png")?"navy":"red";

	var bclr=($(this).children("img").attr("src") === "../suretter/dva.png")?"lavender":"gold";
	var ris=($(this).children("img").attr("src") === "../suretter/dva.png")?"../suretter/raz.png":"../suretter/dva.png";
	
		$(imacc+' .acc-head .lbls').not( $(this)).attr({"src":"../suretter/raz.png"});
	$(this).children("img").attr({"src":ris});
	
$(imacc+' .acc-head').css({"backgroundColor":bclr,"color":clr});
$(imacc+' .acc-head').not( $(this) ).css({"backgroundColor":"lavender","color":"navy"});

$(imacc+' .acc-body').css({"backgroundColor":"gray","color":"red"});
$(imacc+' .acc-body').not( $(this) ).css({"backgroundColor":"#EEE8AA","color":"blue"});
	}