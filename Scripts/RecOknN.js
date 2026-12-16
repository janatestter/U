on = mw = null;
fl = ofl = 0;
mc = me = 0;
t = 0;
b = 0;
ch = zt = zn = 0;
wn = wt = null;
sl = 0;
t2 = 0;
imbckg = obsbckg;

// strk = new Array ("Қазақ", "Орыс", "Неміс", "Ұйғыр", "Қырғыз", "өзбек", "Түрiк", "Татар", "Қарақлпақ", "Башқорт");
strk = new Array (obs);

// "d:/SovetyNar/reclam3.gif");
nnn = 0;


var isOkno = new IsOkno();
var st = Stor();
var stroka;
var td = new Date();
// stroka = 'Бүгін: ' + td.toLocaleDateString();

function IsOkno()
{
   this.n = (document.layers) ? true : false;
   this.o = (navigator.userAgent.indexOf('Opera') != - 1) ? true : false;
   this.i = (document.all && ( ! this.o)) ? true : false;
   this.d = (document.getElementById) ? true : false;
}

function Stor()
{
   if(isOkno.n && (top.frames.length > 0))
   {
      return top.frames[0];
   }
   else
   {
      return top;
   }

}

function geOkno()
{
   var cl;
   if(isOkno.n)
   {
      cl = document.layers[geOkno.arguments[0]];
      for(var i = 1; i < geOkno.arguments.length && cl;
      i ++ )
      {
         cl = cl.document.layers[geOkno.arguments[i]];
      }
      return cl;
   }
   else if(isOkno.i)
   {
      var nn;
      nn = geOkno.arguments.length;
      cl = eval('document.all.' + geOkno.arguments[nn - 1]);
      return cl;
      return cl;
   }
   else
   {
      var n = geOkno.arguments[geOkno.arguments.length - 1];
      cl = document.getElementById(n);
      if(cl) return cl;
      cl = document.getElementsByName(n);
      if(cl) return cl[0];
   }
}

function sbvOkno(v)
{
   if(isOkno.n) st.b.visibility = v;
   else if(st.b.style) st.b.style.visibility = v;
}

function rbuOkno()
{
   if(st.b == st.zn)
   {
      sbvOkno('hidden');
      st.b = st.zt;
      sbvOkno('visible');
   }
   // clearTimeout(st.t);
}

function rbdOkno()
{
   if(st.b == st.zt)
   {
      sbvOkno('hidden');
      st.b = st.zn;
      sbvOkno('visible');
   }
   // clearTimeout(st.t);
}

function clbOkno()
{
   // clearTimeout(st.t);
   sbvOkno('hidden');
}

function gnOkno(n, c)
{
  //  alert("n=" + n);
   document.write('<table  class="syrtan"  id="syrtan" style="position:absolute;" cellpadding=0 cellspacing=0 ><tr><td>');

 //  if (isOkno.n)
   //{
 //     document.write('<layer id="'+n+'" style="border:3px double navy;left:0px; top:0px;" visibility=hide z-index=999>')
   //}
   //else
   //{
      document.write('<div  class="syrtan"  style="position: absolute;border:20px solid blue;'+(isOkno.i?" width : 1; ":"")+' visibility: hidden; z-index: 999;" id="'+n+'">');
   //}
   document.write('<table  ID="nartab"  NAME="nartab" position: absolute; top:4vh; style="border:20px solid purple;" bgColor="lavender" cellpadding=0 cellspacing=0 width="300px" height="42px"><tr><td>');
   document.write('<td height=1 nowrap><spacer type=block width=1 height=1></td></tr><tr><td>');
   document.write('<table cellpadding=0 cellspacing=0 border=0 width="100%" ><tr bgcolor=#F5F5DC>');
   document.write('<td width=1 nowrap bgcolor=ffffff><spacer type=block width=1 height=1></td><td width=18>');
   document.write('<img src="A2Ak.gif" title="Біздің фирма" alt="Біздің фирма" width=18 height=18 border=0 vspace=2 hspace=1></td>');
   document.write('<td width="90%" align=center><font color="red" size=1><i>Мырзалар. Оқу саласынан қандай сұранысыңыз болса да,біз Сізге оны орындап беруге дайынбіз.</i></font></td>');
   document.write('<td width=11>');
   if (n == 'zn')
   {
      document.write('<a href="#" onclick="rbuOkno(); return false;"><img src="bu.gif" title="Жасыру" alt="Жасыру" width=11 height=10 border=0></a>');
   }
   else
   {
      document.write('<a href="#" onclick="rbdOkno(); return false;"><img src="bd.gif" title="Көрсету" alt="Көрсету" width=11 height=10 border=0></a></td><td width=11><a href="#" onclick="clbOkno();return false;"><img src="bc.gif" title="Жабу" alt="ЖабуЗакрыть" width=11 height=10 border=0></a>');
   }
   document.write('</td><td width=1 nowrap bgcolor=#808080><spacer type=block width=1 height=1></td></tr></table></td></tr><tr><td>');
   document.write('<table cellpadding=0 cellspacing=0 border=0 width="100%"><tr bgcolor=cccccc><td width=3><img src="bb.gif" width=3 height=1></td>');
   document.write('<td width="100%" bgcolor=808080><spacer type=block width=1 height=1></td>');
   document.write('<td width=3><img src="bb.gif" width=3 height=1></td></tr>');
   document.write('<tr>');
   document.write('<td>');
   var viso="42px";
  // if(n == 'zn') viso = "50px";
 //  else viso = "500px";
   document.write('</td>');
   document.write('<td bgcolor=lavender height=' + viso + 'cellpadding=0 cellspacing=0 marginspacing=0 marginpadding=0>' + c + '</td>');
 //  document.write('<td width=3 background="bb.gif"><img src="bb.gif" width=3 height=1></td></tr><tr>');
  // document.write('<td width=3 background="bb.gif"><img src="bb.gif" width=3 height=1></td>');
  // document.write('<td height=1 bgcolor=ffffff>');
   //document.write('<spacer type=block width=1 height=1></td>');
 //  document.write('<td width=3 background="bb.gif"><img src="bb.gif" width=3 height=1></td>');
     document.write('</tr></table>');
   document.write('</table>');
   //if (isOkno.n) document.writeln('</layer>');
   //else 
	   document.writeln('</div>');
   document.write('</td></tr></table>');
}

function mvbOkno()
{
   var ozn = 0;
   var ozt = 0;
   if(zn == 0) zn = geOkno('zn');
   if(zt == 0)  zt = geOkno('zt');
   if(ch == 0) ch = geOkno('ch');
}

function shbOkno()
{
   mvbOkno();
   st.zt = zt;
   st.b = st.zn = zn;
   sbvOkno('visible');
}

function pokaz()
{
   var zzz;
   zzz = '<form  ID=o1 Name=oo1  style="width:100%;" ><img ID=PP Name=PP SRC=stroka style="width:100%;"></form>';
   gnOkno('zn', zzz );
   gnOkno('zt', '<form id="o2" name="oo2"><p id="gol1"><font size=1 color="red" face="Times New Roman">Терезені орнына келтіріп, немесе жауып қоюға болады.</font></p></form>');

}

function smena()
{
   clearTimeout(st.t);
   stroka = strk[nnn ++ ];
   if(nnn == strk.length)nnn = 0;
   document.all.PP.src = stroka;
   //= alert(document.all.PP.src);
   st.t = setTimeout('smena();', 49 * 24 * 1000);
}
pokaz();
smena();
