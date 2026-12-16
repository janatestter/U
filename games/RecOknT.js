on = mw = null;
fl = ofl = 0;
mc = me = 0;
t = 0;
b = 0;
ch = zt = zn = 0;
wn = wt = null;
sl = 0;
t2 = 0;

var isOkno = new IsOkno();
var st = Stor();
var stroka;
var td = new Date();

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
   // alert("n=" + n);
   document.write('<span left=0 top=0><table cellpadding=0 cellspacing=0 width="310pt" height="124pt" align="center"><tr><td>');

   if (isOkno.n)
   {
      document.write('<layer id="'+n+'" left=0 top=0 visibility=hide z-index=999>')
   }
   else
   {
      document.write('<div style="position: absolute; left:0; top:0;'+(isOkno.i?" width : 1; ":"")+' visibility: hidden; z-index: 999;" id="'+n+'">');
   }
   document.write('<table NAME="nartab" cellpadding=0 cellspacing=0 border=0 width="300"><tr><td bgcolor=000000>');
   // document.write('<table cellpadding=0 cellspacing=0 border=0 width=100% height=100%><tr bgcolor=ffffff>');
   document.write('<td height=1 nowrap><spacer type=block width=1 height=1></td></tr><tr><td>');
   document.write('<table cellpadding=0 cellspacing=0 border=0 width="100%" ><tr bgcolor=cccccc>');
   document.write('<td width=1 nowrap bgcolor=ffffff><spacer type=block width=1 height=1></td><td width=18>');
   document.write('<img src="../A2Ak.gif" title="Бізді&#1187; фирма" alt="Бізді&#1187; фирма" width=18 height=18 border=0 vspace=2 hspace=1></td>');
   document.write('<td width="90%" align=center><font color="red" size=1><i>Мырзалар. О&#1179;у саласынан &#1179;андай с&#1201;ранысы&#1187;ыз болса да,біз Сізге оны орындап беруге дайынбіз.</i></font></td>');
   document.write('<td width=11>');
   if (n == 'zn')
   {
      document.write('<a href="#" onclick="rbuOkno(); return false;"><img src="../bu.gif" title="Жасыру" alt="Жасыру" width=11 height=10 border=0></a>');
   }
   else
   {
      document.write('<a href="#" onclick="rbdOkno(); return false;"><img src="../bd.gif" title="К&#1257;рсету" alt="К&#1257;рсету" width=11 height=10 border=0></a></td><td width=11><a href="#" onclick="clbOkno();return false;"><img src="../bc.gif" title="Жабу" alt="ЖабуЗакрыть" width=11 height=10 border=0></a>');
   }
   document.write('</td><td width=1 nowrap bgcolor=#808080><spacer type=block width=1 height=1></td></tr></table></td></tr><tr><td>');
   document.write('<table cellpadding=0 cellspacing=0 border=0 width="100%"><tr bgcolor=cccccc><td width=3><img src="../bb.gif" width=3 height=1></td>');
   document.write('<td width="100%" bgcolor=808080><spacer type=block width=1 height=1></td>');
   document.write('<td width=3><img src="../bb.gif" width=3 height=1></td></tr>');
   document.write('<tr bgcolor=cccccc>');
   document.write('<td width=3 background="bb.gif">');
   var viso;
   if(n == 'zn') viso = "110";
   else viso = "100%";
   document.write('<img src="../bb.gif" width=3 height=1></td>');
   document.write('<td nowrap align="center" width="100%" height=' + viso + ' cellpadding=0 cellspacing=0 marginspacing=0 marginpadding=0>' + c + '</td>');
   document.write('<td width=3 background="bb.gif"><img src="../bb.gif" width=3 height=1></td></tr><tr>');
   document.write('<td width=3 background="bb.gif"><img src="../bb.gif" width=3 height=1></td>');
   document.write('<td height=1 bgcolor=ffffff>');
   document.write('<spacer type=block width=1 height=1></td>');
   document.write('<td width=3 background="bb.gif"><img src="../bb.gif" width=3 height=1></td></tr></table>');
    document.write('</td></tr>');
    document.write('<tr bgcolor=red>');
    document.write('<td height=1 nowrap>');
    document.write('<table cellpadding=0 cellspacing=0 border=0 width=1 align=left>');
    document.write('<td height=1 nowrap bgcolor=ffffff><spacer type=block width=1 height=1></td></table>');
    document.write('<table cellpadding=0 cellspacing=0 border=0 width=1 align=right><td height=1 nowrap bgcolor=808080><spacer type=block width=1 height=1></td></table>');
    document.write('</td>');
    document.write('</tr>');
    document.write('<tr bgcolor=yellow><td height=1 nowrap><spacer type=block width=1 height=1></td></tr></table>');
    document.write('</td></tr>');
   document.write('</table>');
   if (isOkno.n) document.writeln('</layer>');
   else document.writeln('</div>');
   document.write('</td></tr></table></span>');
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

function pokaz(par1,par2,par3)
{
   var zzz;
   zzz = '<form  ID="o1" Name="oo1" valign="top" align="center"><center>';
   zzz = zzz+'<marquee behavior="slide" direction="up"  height="70" style="align:center; color: #D9470D; font-size: 18px; font-weight: bolder; line-height: 100%; text-shadow: #000000 0px 1px 1px;">'+par1+'</marquee><br>';
 zzz = zzz+'<marquee behavior="slide"  direction="up" height="60"  style="color: #D947FF; font-size: 22px; font-weight: bolder; line-height: 100%; text-shadow: #000000 0px 1px 1px;">'+par2+'</marquee><br>';
   zzz = zzz+'<marquee behavior="slide"  direction="up"   height="30" style="color: #FF470D; font-size: 24px; font-weight: bolder; line-height: 100%; text-shadow: #000000 0px 1px 1px;">'+par3+'</marquee></center></form>';
  gnOkno('zn', zzz );
   gnOkno('zt','<form id="o2" name="oo2"><p id="gol1"><font size=4 color="maroon" face="Times New Roman">Терезені орнына келтіріп,<br> немесе жауып қоюға болады.</font></p></form>');
   if(top.frames.length == 0)
   {
      if(window.onload) on = window.onload;
      window.onload = shbOkno;
   }
}

pokaz("&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;iPad-ың бар болса","&nbsp;&nbsp;&nbsp;&nbsp;IQ-ың соған сайкес пе","&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;бағып көр!");

