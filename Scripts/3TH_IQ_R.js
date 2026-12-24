var dlS=40;    //izm();
var durys,
    kvo=40,
    imrb,
	vatyT,
	Sp,
	Ot,
    Ms,
	Mr,
    ketu,
	bilS,
	oty,
	ota,
	otb,
	nzap,
	 zipUrl="https://janatestter.github.io/U/IQ_sur/IQ_surV.zip",
    tFN,
    isMobile = !1;
	


function sluvo() {
let first=[];
var sim="";
for(var i=65; i<(65+40);i++){first.push(String.fromCodePoint(i));}
let rS=first.join("");
//alert(rS);
 bilS=first.sort(() => 0.5 - Math.random()).join('');
//alert(bilS);
//	alert(bilS.charCodeAt(0)-64);
}


function korset(a) {
	//alert($("#aty").val()+"=====");
$("#mur").css("display","inline-block");
//-----------ketu ---------
  nz = parseInt($("#aty").val(),10);
  if(nz != 0){  snz=nz;
	   	var nnnZ = (bilS.charCodeAt(snz-1)-64);
	var snnZ=(bilS.charCodeAt(snz-1)-64).toString();
  (index = nz - 1);	
//var sid = $('input[name="rbut"]:checked').attr('id');
var sid = $('input[name="rbut"]').index($('input[name="rbut"]:checked'));
Mr[nnnZ-1]=sid; sid=sid+1;
//alert(sid+"ooooooo  "+"=D=="+Ot[nnnZ - 1]+"===="+nnnZ+"=  DVA "+tFN);
var D=Ot[nnnZ - 1];
//alert(Ot);
//alert(sid+"-----"+D);
if(Ms[nnnZ-1] <2 ){Ms[nnnZ-1]=(sid == D)?7:(sid == 0)?1:2;}


$("#mu1").text(Ms.filter(num => num === 7).length);	
$("#mu2").text(Ms.filter(num => num === 2).length);
$("#mu3").text(Ms.filter(num => num === 1).length);
$("#mu4").text(Ms.filter(num => num === 0).length);
oty[0]=Ms.filter(num => num === 7).length;
oty[1]=Ms.filter(num => num === 2).length;
ota=oty[0];otb=oty[1];otb=ota+otb;


$("#mu1").css("color","red");
$("#mu2").css("color","blue");
$("#mu3").css("color","brown");
$("#mu4").css("color","green");

//let sum= [+ota, +otb].reduce(function(total,current){
//return total + Number(current)||0;})
if(otb	>= 40){$("#uzu").trigger('click');}
}
//===============================

//-------------- kelu  -----------  
    var snz;
  if(nz == 0){nz = 1; $(".mu").css('display',"none"); }
else
{1 == a ?(nz < kvo) ? nz += 1 : nz = 1 :(nz > 1) ? nz -= 1 : nz = kvo;  $(".mu").css('display',"inline-block");  }
 snz=nz;
 

 	var nnnZ = (bilS.charCodeAt(snz-1)-64);
	var snnZ=(bilS.charCodeAt(snz-1)-64).toString();

 
 zzz(nnnZ);
 tFN="v"+snnZ  +".txt";
 	readZipFileKart(zipUrl,tFN);


$("#vaty").css("color",(Ms[nnnZ-1]==7)?"red":(Ms[nnnZ-1]==2)?"blue":(Ms[nnnZ-1]==1)?"brown":"green");

vatyT="Ағымда : "+ nz +"     | Күйі: " + ((Ms[nnnZ-1]===7)?"Дұрыс":(Ms[nnnZ-1]===2)?"Дұрыс емес":(Ms[nnnZ-1]===1)?"Көрдің":"Көрмеген");

	$("#aty").val(nz.toString());	
		$("#vaty").text(vatyT);
		$('#fldst').prop('disabled',(Mr[nnnZ-1] >-1)?true:false);
		$("#dop").css("borderColor",(Ms[nnnZ-1]  == 7)?"white":(Ms[nnnZ-1]  == 2)?"blue":(Ms[nnnZ-1]  == 1)?"yellow":"green");
	}
//-----------------------------	

(/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|ipad|iris|kindle|Android|Silk|lge |maemo|midp|mmp|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows (ce|phone)|xda|xiino/i.test(
    navigator.userAgent
) ||
    /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(
        navigator.userAgent.substr(0, 4)
    )) &&
    (isMobile = !0),
    $(document).ready(function () {
		$("#surt").css("width",(isMobile)?"95.6vw":"98vw");

$('#vaty').css('font-size',(isMobile == true)?'12px':'20px');
$('#vaty').css('left',(isMobile == true)?'8vw':'7vw');
$('#mur').css('left',(isMobile == true)?'8vw':'7vw');
$('#mur').css('font-size',(isMobile == true)?'12px':'16px');

$('#mu1').css('left',(isMobile == true)?'58vw':'55vw');
$('#mu2').css('left',(isMobile == true)?'63vw':'59vw');
$('#mu3').css('left',(isMobile == true)?'68vw':'63vw');
$('#mu4').css('left',(isMobile == true)?'73vw':'67vw');


$('#vaty').css('width',(isMobile == true)?'46vw':'44vw');
$('#vaty').css('height',(isMobile == true)?'36px':'36px');
$('#ishek').css('height',(isMobile == true)?'40vh':'57vh');

    //    1 == isMobile && ketu && (window.location = "http://www.a2a777.somee.com/" + ketu + ".aspx"),
  

            $("#uzu").click(function () {
			if($("#uzu").val() === "Толық тест"){window.location = "http://www.a2a777.somee.com/IQ_R.aspx"};
			  $("#Tabl").show(),
			 //   $("#tupo").show(),
				//  $("#tupoT").show(),
            $("#ishek").hide(),
                    $("#gltab").hide(),
					                  $("#nvg").show(),
                 	       $("#mur").hide(),
					  $("#uzu").val("Толық тест"),
                    $("#uzu").show(),
					      $("#znk").show(),
                       $("#uzu").css('left',(isMobile == true)?'58vw':'80vw'),
				   $("#znk").css('left',(isMobile == true)?'93vw':'96vw'),
				   $("#alker").show();
					  $("#more").css('display','none');
					  		//  $("#pusk").css('display','none');
					  		  $("#tup").css('display','inline-block');
					natige();
					
moveSvgLine();

 }),
			$("#alga").click(function () {
                korset(!0);
            }),
            $("#keri").click(function () {
                korset(!1);
            }),
            $("#pusk").click(function () {
					($$pattern = "#^[0-9]+$#"),
                    sluvo(),
					Ms= new Array(40).fill(0),
					Mr= new Array(40).fill(-1),
                   oty= new Array(4).fill(0),
				   ota=0,
				   otb=0,
                   $("#Tabl").hide(),
			//	alert((bilS.charCodeAt(0)-64).toString()),
                    $("#aty").val("0"),
                    $("#vaty").val("0"),
                    $("#nvg").hide(),
                    $("#uzu").val("Үзу"),
                    $("#uzu").show(),
				    $("#uzu").css('left',(isMobile == true)?'80vw':'92vw'),
					     $("#znk").css('left',(isMobile == true)?'93vw':'96vw'),
					     $("#znk").show(),
						 $("#ishek").show(),
                    $("#gltab").show(),
                    $("#alker").show(),
                    $("#Crbu").show(),
					  $("#dop").show(),
					  	  $("#dop").css('font-size',(isMobile==true)?'12px':'18px'),
					//    $("#keri").hide(),
					    $("#kos").show(),
							    $("#vaty").show(),
	 $("#tup").css('left',(isMobile)?'70vw':'74vw');
korset(!1) ;
  		 }),
	 $("#tup").click(function () {window.location = "https://janatestter.github.io/U/index.html"})			 
	// }) 
		 });
//=======

function readZipFileKart(url,filname){
	var textString;
fetch(url)
.then(response => response.arrayBuffer())
.then(async(data ) => {
const zip = await JSZip.loadAsync(data);
const file = zip.file(filname);
if(file){
 textString = await file.async("string");
$("#surt").attr("src","data:image/gif;base64,"+textString);
} else {
alert("Не найден файл "+filname);
}
});
}
//======

function zzz(nzap){
	 var ggg;
 var pdstr;
 var rr;
	fetch("https://janatestter.github.io/U/IQ_sur/zzz.txt" )
	.then((resp) => resp.text())
	.then(data => { const zz = data;
	   if (zz.indexOf('\r\n') > -1){var ggg = zz.split('\r\n');
 //  alert(ggg.length+ggg[78]); 

 Sp=[];Ot="";
for(var i=0; i<40;i++)
{/*alert((i+1)+"-------------"+String.fromCharCode(Number(ggg[2*(i)+1])+Number(90)));*/ Sp.push(String.fromCharCode(Number(ggg[2*(i)])+Number(90)));
Ot=Ot+ggg[2*(i)+1];
 }
S2=Sp.join("");
//alert(Ot);

   if (ggg[2*(nzap-1)].indexOf(',') > -1){ const pdstr = ggg[2*(nzap-1)].split(',');
$("#kos").empty();
kos="<br/>";
for(var i=0;i<pdstr.length;i++){var imba="rb"+i;
var vv=(Mr[nzap-1] === i)?' checked="checked" ':'';
var jalgyz='<label><input type="radio" class="tanR" name="rbut" id="'+imba +'" value="-1"'+vv+' >'+pdstr[i]+'</input></label>';
jalgyz=jalgyz.replace('#','');

//$("#kos").append('<label><input type="radio"  name="rbut" id="'+imba +'" value="-1" >'+pdstr[i]+'</input></label>');
$("#kos").append(jalgyz);
}

$("#dtxt").text(("-1,-6,-8,-12,-14,-15,-19,-20,-24,-27,-30,-37,-40,".indexOf("-"+nzap+",")>-1)?"Жауапта қандай әріп болуы керек":" . ");
}}})

  
}


function kerek(){vh
	fetch("https://janatestter.github.io/U/FIMA/kerekter.txt" )
	.then((resp) => resp.text())
	.then(data => { const kerek = data;
//	alert(kerek);
	   if (kerek.indexOf(",") > -1){ durys = kerek.split(",");//.join("");
   //alert(durys.length+durys[33]);   
   }      
})
}


function roden(){
 	fetch("https://janatestter.github.io/U/IQ_sur/dummon3.txt" )
	.then((resp) => resp.text())
	.then(data => { const kart = data;
//$("#liter").attr("src","data:image/gif;base64,"+kart);$("#maimyl").css('height','13vh');
$("#liter").css('display','none');
	$("#dop").css("display","none");
		$("#kos").css("display","none");
$("#mur").css("display","none");

$("#znk").show();
$("#dubler").html("<span><img id='maimyl'  src='data:image/png;base64,"+kart+"'  /></span><p >&emsp;Соңғы кездерде адамдардың интеллектуалдық қабілеттерін сынап-өлшеу үшін арнайы программалар қолданылып жүр.  Біз де, сол тенденцияны ескере отырып, кішіқұрым программа жасап, оны ортаға ұсынудамыз. <br>&emsp;IQ-тестері әр адамға пайдалы деп ойлаймыз. Өзінің білім деңгейі мен ойлану қабілеттерін білген әр кісіге маңызды білім деп есептейміз. Шет елдерде бұндай тесттен өту көп жағдайларда міндет болып саналады.<br>&emsp; Тестіден асыкпай, абыржымай, дұрыс тыныстағы кезде өткен орынды. Бұл тапсырмаларға қайта-қайта жауптар беріп, жоғары дәрежеге жетемін деп әуреленбеу керек. Біраз ұақыт өткізіп, өзіңізді жаңадан сынағаныңыз жөн болады. Көп зерттеушілердің қорытындысы бойынша, жақсы нәтиже деп 130-160 ұпай аралығын айтуға ыңғайлы. Тексеруден сәтті өтуіңізге тілектеспіз. </p>");
$("#dubler").css({'width':(isMobile)?'86vw':'40vw','height':'44vh','color':'brown','margin':'auto','border':'2px solid khaki','font-size':(isMobile)?'12px':'18px','textAlign':'left'});
$("#maimyl").css({'width':'auto','height':'13vh','float':'left','margin':'0 15px 10pz 0'});
	}); 
}

function natige(){
 	fetch("https://janatestter.github.io/U/IQ_sur/REZT.txt" )
	.then((resp) => resp.text())
	.then(data => { const kart = data;
$("#liter").attr("src","data:image/gif;base64,"+kart);
$("#liter").css('display','inline-block');
$("#liter").css({'width':(isMobile)?'99vw':'40vw','height':(isMobile)?'44vh':'52vh','border':'2px solid khaki'});
$("#dubler").css('display','none');
	}); 
}

function moveSvgLine(){
	$('#svgLine').attr({'y1':0, 'y2':0});
if (ota != 0)
{
	$('#svgL').css('display','block');
	var oo;
		if(isMobile == true){oo=(80.5-ota*1.268)+"%";} else {oo=(80-ota*1.256)+"%";}
$('#svgLine').attr({'y1':oo, 'y2':oo});

$('.overlay-text').empty(); 
$('#container').append('<span class="overlay-text">Сіздің ұпайыңыз: '+(ota*4).toString()+'</span>'); 
}
}
