var pyes;
var userDeviceArray = [ 
{device: 'Android', platform: /Android/}, 
{device: 'iPhone', platform: /iPhone/}, 
{device: 'iPad', platform: /iPad/}, 
{device: 'Symbian', platform: /Symbian/}, 
{device: 'Linux', platform: /Linux/}, 
{device: 'Macintosh', platform: /Macintosh/} 
]; 
var platform = navigator.userAgent; 
function getPlatform() { 
for (var i in userDeviceArray) { 
if (userDeviceArray[i].platform.test(platform)) {
pyes=true; 
return userDeviceArray[i].device; 
} 
} 
pyes=false;
return 'Неизвестная платформа!' + platform; 
} 
//----------------------
getPlatform(); 
if (pyes==true){ if(platform.search("Puffin") === 0){
var purl=document.location.href; 
			if(purl.indexOf('BioL1050_N2.html')+1){
				window.location='http://www.a2a777.somee.com/BioL3000.aspx';}	
	else {window.location='http://www.a2a777.somee.com/Ten.aspx';} 
	}
}
//------------------------------------------------------
var jsReady = false; 
var zhauap="";
var s,g,n;
function isReady() {    return jsReady; 
} 

function pageInit(){
    jsReady = true; 
	}

document.onclick = function(event){
    event = event || window.event;
    if (!event.target) {
        event.target = event.srcElement;
    }
  zhauap=event.target.id.toString();
  if(zhauap.substring(0,5)==="polot"){zhauap=zhauap.substring(5);} else {zhauap="no";}
 n=zhauap.indexOf("_");
s=parseInt(zhauap.substring(0,n));
g=parseInt(zhauap.substring(n+1)); 
if(!isNaN(parseFloat(s)) && isFinite(n) && !isNaN(parseFloat(g)) && isFinite(g)){
var ta=document.getElementById("tan").value;
var l=ta.substr(0,s-1);
var r=ta.substring(s);
ta=l+String.fromCharCode(65+g)+r;
document.all.tan.value=ta;
if(ta.indexOf("x")<0){boldym(ta);}
}
}

function Mkiris(){
var nnn=document.getElementById("svara").selectedIndex;	
	 var movie =document["TIM"] || document.embeds["SixInOne"];
	 switch(nnn) {
    case 1: movie.birshak(); break;
    case 2: movie.ekishak(); break;
	case 3: movie.ushshak(); break;
	case 4: movie.totshak(); break;
    }
}

function basyna(){
 var movie =document["TIM"] || document.embeds["SixInOne"];
   movie.tohead();
}
function boldym(par){
    //var movie = (navigator.appName.indexOf("Microsoft")!=-1 ? window : document)["ENT_R"];
	   document.all.sheti.style.display="none";
 var movie =document["TIM"] || document.embeds["SixInOne"];
   movie.aiaktau(par); 
  }

  function uzdim(){
 var movie =document["TIM"] || document.embeds["SixInOne"];
   movie.sbrs();
      document.all.asty.style.display="block";
   document.all.sheti.style.display="none";
   	   	   document.all.frwd.style.display="none";
		   	   document.all.bck.style.display="none";
  }
  function basta(){
 //   var movie = (navigator.appName.indexOf("Microsoft")!=-1 ? window : document)["ENT_R"];
  var movie =document["TIM"] || document.embeds["SixInOne"];
   movie.tieu();
    document.all.asty.style.display="block";
  }

     function nuska(){
		 		 document.all.pbr.style.display="block";
		 document.all.output.innerHTML="";
		if(document.all.asty.style.color=="red"){document.all.asty.style.color="blue";}
		else{document.all.asty.style.color="red"; }
 //var movie =document["TIM"] || document.embeds["SixInOne"];
  //movie.tup(); 
   }
     function nusa(){
var movie =document["TIM"] || document.embeds["SixInOne"];
   movie.tup();
   }
   function koru(){
	   document.all.sheti.style.display="none";
 var movie =document["TIM"] || document.embeds["SixInOne"];
   movie.algatart();
   }
    function kaitu(){
 var movie =document["TIM"] || document.embeds["SixInOne"];
   movie.ganab();
      document.all.asty.style.display="block";
   }
   
   function teske(){
 //   var movie = (navigator.appName.indexOf("Microsoft")!=-1 ? window : document)["ENT_R"];
 var movie =document["TIM"] || document.embeds["SixInOne"];
   movie.kospa();
     document.all.asty.style.display="none";
    document.all.sheti.style.display="block";
	   document.all.frwd.style.display="block";
	      document.all.bck.style.display="none";
    }
	
  function zhanartu(){
 var movie =document["TIM"] || document.embeds["SixInOne"];
   movie.ustsel();
    }

function belgileu(par){
       document.all.polot1[par+1].checked=true; 
    //var movie = (navigator.appName.indexOf("Microsoft")!=-1 ? window : document)["SixInOne"];
 var movie =document["TIM"] || document.embeds["SixInOne"];
    movie.tandalgan(par+1);   
  }
  
  function javaFN(){
 var movie =document["TIM"] || document.embeds["SixInOne"];
   movie.premen(document.all.spredA.selectedIndex); 
document.getElementById("tdpol").style.display="block";
document.getElementById("tdpred").style.display="none";
  }
  function javaF(){
 var movie =document["TIM"] || document.embeds["SixInOne"];
   movie.premen(document.all.spred.selectedIndex); 
  }
  
     function belgi(par) {
        document.all.polot1[par].checked=true; 
		 }
     function sendToJavaScript(value) {
        document.all.output.innerHTML= value;
		 }
	  function uslo(par){
var rt;	
	if(par==1) rt= document.all.spred.selectedIndex;
	else
   rt= document.all.svari.selectedIndex + "♠" + document.all.skvo.selectedIndex ;//+ "♠"  + (document.all.spred.selectedIndex);
  return rt;
  }
function esk(par){
if(par=="block"){document.getElementById("output").innerHTML="";}
document.all.pbr.style.display=par;
document.all.asty.style.display=(par=="block")?"none":"block";
} 

  function algabas(){
 var movie =document["TIM"] || document.embeds["SixInOne"];
   movie.algatart();
    }
  function keribas(){
 var movie =document["TIM"] || document.embeds["SixInOne"];
   movie.keritart();
    }
function skryt(p1,p2){
if(p1=="sol") document.all.frwd.style.display=p2;
if(p1=="ony") document.all.bck.style.display=p2;
if(p1=="sheti") document.all.sheti.style.display=p2;
}

function gabu(par){
var ter=document.getElementById('output');
ter.innerHTML=par;
}
function astash(){
    document.all.asty.style.display="block";	
}
function astzhap(){
    document.all.asty.style.display="none";	
}
function toSol(par){
var ter=document.getElementById('output');
ter.innerHTML=par;
}
function dobav(par){
document.all.chtk.value=par;	
}
function habar(par){
	alert(par);
}