	var ofs1;
	var ofs2;
	var ofs3;
	var durys;
	var kus;
	var kvo;
	var lines;
	var goly;
	var goldar;
	var gol;
	var glamas;
	var zhauaptar;
	var zhaksy;
	var surak;
	var dlGol;
	 var neact;
	 var tndu;
	 var kiris=0;
	 var ketu;
	 
	  var isMobile = false;
      if (/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|ipad|iris|kindle|Android|Silk|lge |maemo|midp|mmp|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows (ce|phone)|xda|xiino/i.test(navigator.userAgent)
    || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(navigator.userAgent.substr(0, 4)))
	{ isMobile = true;}
	 
	
             function gylgu(par) {
			 			if(neact==undefined){neact=2;}
				if(par==neact){
      $("#syrt").scrollLeft($("#der"+par).offset().left);
	  if(neact==2){$('#tup').hide();$('#pusk').hide();$('#ura').hide();} else {$('#tup').show();$('#pusk').show();/*$('#ura').show();*/}
	//    $("#syrt").stop().animate({ scrollLeft: $('#der'+par).offset().left - $("#syrt").offset().left + $("#syrt").scrollLeft()-6 });

neact=(par===1)?2:1;
	
	   $("#glg"+par).css({"background-color":"gray","border-color":"brown","color":"red","cursor":"default"});
	   $("#glg"+neact).css({"background-color":"SteelBlue","border-color":"navy","color":"yellow","cursor":"pointer"});
	   
                document.all.syrt.top="0px";
        }
}


function bas(){
	    $("#glg1").css({"background-color":"gray","border-color":"brown","color":"red","cursor":"default"});
	    $("#glg2").css({"background-color":"SteelBlue","border-color":"navy","color":"yellow","cursor":"pointer"});
}

function tolt(){
	$("#blm").empty();
var bals=blmsany[parseInt($("#toby").val(),10)];
for(var i=1;i<=bals;i++){
var stro='<option value="'+i+'" ';
if(i==0){stro+=' selected ';}
stro+='>'+i+' </option>';
$("#blm").append( $(stro));
}
prost();
}

function prost(){
 var fls=fily[parseInt($("#toby").val())];
	fetch(fls)
	.then((resp) => resp.text())
	.then(data => { goly = data;
	goly=ashu(goly);
	goldar = goly.split(/[\n\r]+/);
 gol=get_line(goly, 0); 
 if(gol.indexOf(",")>-1){ durys=gol.split(',').join('');}
else{  var du="";
	for(var i=0;i<gol.length;i++){ if(gol.charCodeAt(i)>57){du=du+(gol.charCodeAt(i)-64);}}
durys=du;
}
	})
}

 function ashu(stri){
	//строка.charCodeAt(номер символа в строке);
	//String.fromCharCode(Юникод, Юникод, Юникод...);
//	let result = arr.map(function(item, index, array) {
  // возвращается новое значение вместо элемента
//});
	
        var o, l, i;
        var nStr;
        var mms;
        nStr = "";
        l = stri.length;
		var nstr="";
        for (i = 0; i < l; i++)
        { mms = stri.charCodeAt(i);
		             if (mms > 29)
            { var a = String.fromCharCode(mms+2);
               nstr = nstr + a;
          }
		  else{  nstr = nstr + stri[i];}
            }
         return nstr;
    }


function sluvo(){
var arr2 = [];
var i=0;
var a;
glamas=[];
do { 
 a=Math.round( Math.random() * 30);
if((arr2.indexOf(a) == -1) &&(a>0)){arr2.push(a);
var b=[]; b.push(a);
var f=sluot();
 b.push(f);
var YFL;
if(!/^[1-5]+$/.test(durys)){YFL=1; durys=""; }
 else {YFL=0;kus=durys.substr(ofs1,dlS); var c=kus.substr(a-1,1);}
 var d=f.indexOf(c)+1;
b.push(d);
glamas.push(b);
 i++;}
} while(i<kvo);	
 }

function sluot(){
var arr2 = [];
var i=0;
var a;

do { 
 a=Math.round( Math.random() * 5);
if((arr2.indexOf(a) == -1) &&(a>0)){arr2.push(a); i++;}
} while(i<5);
var ret=arr2.join('');
return ret;
 }


function tupoi(){
   var top=$("#toby").val();
   var blm=$("#blm").val();
    ofs1=(parseInt(blm,10)-1)*dlS;
	ofs2=(parseInt(blm,10)-1)*dlGol;
      var ss=$("#ss").val();
	  kvo=parseInt(ss,10);
$("#vaty").text(pany[parseInt($("#toby").val(),10)]);	  

	   /*
goldar = goly.split(/[\n\r]+/);
gol=get_line(goly, 0); 
	//  durys=(ashu(gol).split(',')).join('');  // если кодирован
	

if(gol.indexOf(",")>-1){ durys=gol.split(',').join('');}
else{
			  var du="";
			  	//строка.charCodeAt(номер символа в строке);
	//String.fromCharCode(Юникод, Юникод, Юникод...);
	 
			  for(var i=0;i<gol.length;i++){ if(gol.charCodeAt(i)>57){du=du+(gol.charCodeAt(i)-64);}}
durys=du;
}
*/
	ofs2=(parseInt($("#blm").val(),10)-1)*dlGol;

$$pattern = '#^[0-9]+$#';
var YFL;
if(!/^[1-5]+$/.test(durys)){YFL=1; durys=""; }
 else {YFL=0;kus=durys.substr(ofs1,dlS); }
var surka=[];
var stroka="";	
for(var nvn=1; nvn<=dlGol;nvn++){
var vv=ofs2+nvn-YFL;
//var AA=ashu(goldar[vv]);   // если кодирован
var AA=goldar[vv];
var idx=(vv-1+YFL) % 6;
var nv=parseInt((nvn-1+YFL)/6);
if(idx!=0){
	if(YFL!=1){
	AA="&nbsp;&nbsp;&nbsp;&nbsp;"+ String.fromCharCode(64+idx)+ ")&nbsp;&nbsp;"+ ((kus[nv]==idx)?"√":"▪")+AA.substr(3);}
	else{	
	AA=AA.replace('›','√');
	AA="&nbsp;&nbsp;&nbsp;&nbsp;"+ AA;
}
 }
stroka=stroka+AA+"<br />";
surka.push(AA+"<br />");
}
$('#tupo').html(surka);
$('#habar').hide();
}


function goT(){
	ofs2=(parseInt($("#blm").val(),10)-1)*dlGol;
var YFL;
if(!/^[1-5]+$/.test(durys)){YFL=1; durys=""; }
 else {YFL=0;kus=durys.substr(ofs1,dlS); }
for(vv=1; vv<=kvo;vv++){
var nn=ofs2+(parseInt(glamas[vv-1][0])-1)*6+1;
//var AA=ashu(goldar[nn]);   // если кодирован
var AA=goldar[nn-YFL];
AA="<span style='color:red;Font-size:20px;'>"+ vv+"&nbsp;&nbsp;&nbsp;</span>"+AA.substr(5);
var birsu=[];
birsu.push(AA);
//▪√

 var nnn=parseInt(glamas[vv-1][0])-1;
nn=ofs2+(nnn)*6+1;
var pp=glamas[vv-1][1];
for(var vo=1; vo<=5;vo++){
var ppp= parseInt(pp[vo-1],10);
 //AA=ashu(goldar[nn+ppp]);   // если кодирован
  AA=goldar[nn+ppp-YFL];
  AA=String.fromCharCode(64+vo) + ") "+AA.substr(0,2)+AA.substr(4);
 
var idx=(nn+ppp-1+YFL) % 6;
var nv=parseInt(glamas[vv-1][0],10);
if(YFL!=1){ AA=((kus[nv-1]==idx)?"√":"▪")+AA.substr(3);}
else{AA=AA.replace('›','√'); if(AA.indexOf('√')>-1){glamas[vv-1][2]=vo;}
	AA="<span style='color:red;Font-size:20px;'>"+ "&nbsp;&nbsp;&nbsp;</span>"+AA;}
 birsu.push(AA);
}
surak.push(birsu);
}
}

function pokaz(){
nz=parseInt($("#aty").val());
$("#vaty").text(pany[parseInt($("#toby").val(),10)]+$("#aty").val()+"/"+$("#ss").val());
var zhn=zhauaptar.charCodeAt(nz-1)-64;
if(zhn.toString() != 'x'){ $('#rbl_'+ (zhn-1).toString()).prop('checked', true);}
$("#sura").html(surak[nz-1][0]);
for(var vo=1;vo<=5;vo++){
$("#gup"+vo).html(surak[nz-1][vo].replace('√','▪'));
}
if(parseInt(tndu[nz-1])>=2){$("#rblT").hide();$('.gup').attr('onclick', '');}
else {$("#rblT").show();}
}

function prtkl(){
var prtkl=[];
var AA;
var sn;
var sk;
var cv;
var nn1=kvo-zhauaptar.split(/[x]/).length +1;
var nn2=zhaksy.split(/[+]/).length -1;
if(nn1>0){ $("#vaty").text(pany[parseInt($("#toby").val(),10)] + "-"+ Math.ceil((nn2/nn1)*100) +"%");}
else{ $("#vaty").text(pany[parseInt($("#toby").val(),10)] + " - ");}
$("#mur").hide();
for(var i=0;i<kvo;i++){
prtkl.push(surak[i][0]+"<br />");
for(var j=1;j<=5;j++){
AA=surak[i][j];

sk="</span>";
cv="";
if( (j==zhauaptar.charCodeAt(i)-64)){sn="<span style='text-decoration:line-through;color:";}  else  {sn="<span style='color:";}
if(AA.indexOf("√")>-1){cv="maroon;"} else{
if((j == zhauaptar.charCodeAt(i)-64)){cv="green;"}
 else {cv="blue;"}}
sn=sn+cv+"'>";
AA=sn+AA+sk;
prtkl.push(AA+"<br />");
}}
$('#tupo').html(prtkl);
$('#tupo').css("display","block");
}

function korset(par){
nz=parseInt($("#aty").val());
index=nz-1;
//var radio =$("#form1 input[type='radio']:checked").val();

var radio =$('input[name=rbl]:checked', '#form1').val();
if((radio !=undefined)  &&(radio !=parseInt(zhauaptar[index])) && (parseInt(tndu[index])<2)){
zhauaptar=zhauaptar.substr(0,index) + radio + zhauaptar.substr(index+1);
tndu=tndu.substr(0,index) + (parseInt(tndu[index])+1) + tndu.substr(index+1);
if((radio.charCodeAt(0)-64) == parseInt(glamas[index][2])){zhaksy=zhaksy.substr(0,index) + "+" + zhaksy.substr(index+1);
tndu=tndu.substr(0,index) + (parseInt(tndu[index])+1) + tndu.substr(index+1);
}
}

if(par==true){if(nz<kvo) {nz=nz+1; }else{nz=1;}}
else { if(nz>1) {nz=nz-1; }else{nz=kvo;}}

$("#aty").val(nz.toString());
var nn1=kvo-zhauaptar.split(/[x]/).length +1;
var nn2=zhaksy.split(/[+]/).length -1;
if(nn1>0){$("#mu1").text((nn1).toString()); $("#mu2").text((nn2).toString()); $("#mur").css("display","inline-block"); }

$('.ryba').prop('checked', false);
if(nn1==kvo){$('#rblT').css('display', 'none');
$('#uzu').val("Жауап");
//$('.gup').attr('onclick', '');
}
pokaz();
}

function get_line(value, line){
	var lines = value.split(/[\n\r]+/);
	return lines[line];
}
$(document).ready(function() {
	if((isMobile==true) && (ketu)){ window.location='http://www.a2a777.somee.com/'+ketu+'.aspx';} ;
tndu="";
dlGol=dlS*6;
if(goly ==""){
prost();	}

   $(".gup").click(function(e) {  
$('.ryba').prop('checked', false);
var e=e||window.event;
var n=this.id.substr(3)-1;	
	e.preventDefault()
$('#rbl_'+ (n).toString()).prop('checked', true);
  });

   $("#toby").change(function() {  
 tolt(); 
  });
  
   $("#alga").click(function() {
   korset(true);
    });
	
	  $("#keri").click(function() {
     korset(false);
	 });
	
   $("#pusk").click(function() {
   var top=$("#toby").val();
   var blm=$("#blm").val();
    ofs1=(parseInt(blm,10)-1)*dlS;
	ofs2=(parseInt(blm,10)-1)*dlGol;
      var ss=$("#ss").val();
	  kvo=parseInt(ss,10);
 
//	   goly=$('#TAr').val();
//goldar = goly.split(/[\n\r]+/);
	var gol=get_line(goly, 0); 
if(gol.indexOf(",")>-1){ durys=gol.split(',').join('');}
else{	  var du="";
	  for(var i=0;i<gol.length;i++){ if(gol.charCodeAt(i)>57){du=du+(gol.charCodeAt(i)-64);}}
durys=du;
}
	ofs2=(parseInt($("#blm").val(),10)-1)*dlGol;
$$pattern = '#^[0-9]+$#';
var YFL;
if(!/^[1-5]+$/.test(durys)){YFL=1; durys=""; }
 else {YFL=0;kus=durys.substr(ofs1,dlS); }
zhauaptar="x".repeat(kvo);
zhaksy="-".repeat(kvo);
tndu="0".repeat(kvo);
sluvo();
   
$('#Tabl').hide();
$("#aty").val("1");
$('#nvg').hide();
$('#uzu').val("Үзу");
$('#uzu').show();
$('#ishek').show(); 
$('#gltab').show(); 
$('#alker').show(); 
 $('#Crbu').show(); 

surak=[];
goT();
pokaz();
});


   $("#tup").click(function() { 
if($('#tupo').css('display')=="none") {tupoi(); $('#tupo').css("display","block"); $('#tupo').css("height","64vh");
$('#Tabl').hide(); $('#gltab').show();  $('#Crbu').hide(); 
$('#pusk').hide();$('#ura').hide();$('#uzu').hide();
    } 
else{$('#tupo').css("display","none");
$('#Tabl').show(); $('#gltab').hide();
$('#habar').show();$('#pusk').show();/*$('#ura').show();*/  
}
 });
 
 $('#uzu').click(function() {$("#vaty").text(pany[parseInt($("#toby").val(),10)]); $("#mur").hide(); 
 $('#uzu').val("Жабу");$('#tupo').css("height","70vh");$('#ishek').hide(); $('#gltab').hide(); $('#alker').hide(); $('#Crbu').hide(); 
 if($('#tupo').css('display')=="none") { prtkl(); $('#tupo').css("display","block");  $('#gltab').show();    } 
else{
	$('#tupo').css("display","none"); $('#gltab').hide();$('#habar').show();$('#nvg').show();$('#uzu').hide();$('#Tabl').show();
if(ketu){++kiris} if((kiris>2) && (ketu)){ window.location='http://www.a2a777.somee.com/'+ketu+'.aspx';}
}
 });
});
