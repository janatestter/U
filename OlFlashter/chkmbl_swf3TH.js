var hasFlash = function () {
    var hasFlash = false;
    try {
        var ao = new ActiveXObject('ShockwaveFlash.ShockwaveFlash');
        if (ao) {
            hasFlash = !hasFlash;
        }
    } catch (e) {
        if (navigator.mimeTypes
            && navigator.mimeTypes['application/x-shockwave-flash'] != undefined
            && navigator.mimeTypes['application/x-shockwave-flash'].enabledPlugin) {
            hasFlash = !hasFlash;
        }
    }
    return hasFlash;
};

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
var purl=document.location.href; purl=purl.replace("3TH.html","3THM.html");
getPlatform(); 
if (pyes==true){
	    if(platform.search("Puffin") > 0) {
			var purl=document.location.href; 
			if(purl.indexOf('Matematika3000.html')+1){purl=purl.replace("3000.html","3000M.html");}
else if(purl.indexOf('Phisyc3T.html')+1){purl=purl.replace("3T.html","3TM.html");}
else {purl=purl.replace("3TH.html","3THM.html");}
window.location=purl;}
	else {window.location='http://www.a2a777.somee.com/Ten.aspx';}
}
else
{if(hasFlash==false){window.location='http://www.a2a777.somee.com/Ten.aspx';}
}

//-----------------------------
     var jsReady = false;
     function isReady() {
         return jsReady;
     }
     function pageInit() {
         jsReady = true;
         document.forms["form1"].output.value += "\n" + "JavaScript is ready.\n";
     }
     function thisMovie(movieName) {
         if (navigator.appName.indexOf("Microsoft") != -1) {
             return window[movieName];
         } else {
             return document[movieName];
         }
     }
     function sendToActionScript(value) {
         thisMovie("Alg_Geom").sendToActionScript(value);
     }
     function sendToJavaScript(value) {
  //       document.forms["form1"].output.innerHTML= "ActionScript says: " + value + "\n";
        document.all.output.innerHTML= value;
		 }

function gabu(par){
var ter=document.getElementById('Sol');
ter.innerHTML='';
}   

function novy(par){
var imf,ext,ls,lss,lp;
window.parent.frames['Sol'].document.close();
if(navigator.appName=="Microsoft Internet Explorer")
{
ls=par.length;
lp=par.indexOf(".pdf");
imf=par.substring(0,lp);
imf=imf+".swf";
par=imf;
window.parent.frames['Sol'].document.write("<object width=530 height=130 data='"+par+"' ></object>");
}
else window.parent.frames['Sol'].location = par;
}

function toSol(par){
var ter=document.getElementById('Sol');
ter.innerHTML=par;
}

