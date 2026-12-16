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
         thisMovie("Biol1050").sendToActionScript(value);
     }
     function sendToJavaScript(value) {
  //       document.forms["form1"].output.innerHTML= "ActionScript says: " + value + "\n";
        document.all.output.innerHTML= value;
		 }
 </script>
 
  <script language=JavaScript type="text/javascript">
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

   function napre() {
   var nn= document.getElementById("kvo").value;
      thisMovie("Biol1050").berupre(nn);
	  document.all.mkol.text=nn;
   }
   function usT(p) {
      	  document.getElementById("tkol").value=p;
		    	  document.getElementById("mkol").text=p;
   }
