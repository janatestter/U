   jQuery(function($)  {
	$('#accordeon .acc-head').on('click', f_acc);

});

function f_acc(){
	//$('#accordeon .ac-body').slideUp(1000);
	$('#accordeon .acc-body').not( $(this).next()   ).slideUp(500);
	$(this).next().slideToggle(700);
	$('#accordeon .acc-head .lbls').not( $(this)).css({"border":"1px solid red"});
	$(this).children("img").css({"border":"1px solid fuchsia"});
	
	var clr=($(this).children("img").attr("src") === "../suretter/switch_minus.gif")?"navy":"darkgreen";

	var bclr=($(this).children("img").attr("src") === "../suretter/switch_minus.gif")?"LightGray":"Burlywood";
	var ris=($(this).children("img").attr("src") === "../suretter/switch_minus.gif")?"../suretter/switch_plus.gif":"../suretter/switch_minus.gif";
	
		$('#accordeon .acc-head .lbls').not( $(this)).attr({"src":"../suretter/switch_plus.gif"});
	$(this).children("img").attr({"src":ris});
	
$('#accordeon .acc-head').css({"backgroundColor":bclr,"color":clr});
$('#accordeon .acc-head').not( $(this) ).css({"backgroundColor":"LightGray","color":"navy"});

$('#accordeon .acc-body').css({"backgroundColor":"gray","color":"purple"});
$('#accordeon .acc-body').not( $(this) ).css({"backgroundColor":"WhiteSmoke","color":"DimGrey"});
	}
	

$(document).ready(function(){
	$(".pane .delete").click(function(){
		$(this).parents(".pane").animate({ opacity: 'hide' }, "slow");
	});
				$("#accordion").accordion({
				effects:'transfer',
					active: false,
					collapsible: true,
					autoHeight: false
				});
			});

	
	