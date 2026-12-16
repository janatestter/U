var dlS=izm();
var ofs1,
    ofs2,
    ofs3,
    durys,
    kus,
    kvo,
    lines,
    goly,
    goldar,
    gol,
    glamas,
    zhauaptar,
    zhaksy,
    surak,
    dlGol,
    neact,
    tndu,
    ketu,
    kiris = 0,
    isMobile = !1;
function gylgu(a) {
    null == neact && (neact = 2),
        a == neact &&
            ($("#syrt").scrollLeft($("#der" + a).offset().left),
            2 == neact ? ($("#tup").hide(), $("#pusk").hide(), $("#ura").hide()) : ($("#tup").show(), $("#pusk").show()),
            (neact = 1 === a ? 2 : 1),
            $("#glg" + a).css({ "background-color": "gray", "border-color": "brown", color: "red", cursor: "default" }),
            $("#glg" + neact).css({ "background-color": "SteelBlue", "border-color": "navy", color: "yellow", cursor: "pointer" }),
            (document.all.syrt.top = "0px"));
}
function bas() {
    $("#glg1").css({ "background-color": "gray", "border-color": "brown", color: "red", cursor: "default" }),
        $("#glg2").css({ "background-color": "SteelBlue", "border-color": "navy", color: "yellow", cursor: "pointer" }),
        $("input[type==radio]").each(function () {
            $(this).checked && $(this).prop("checked", !1);
        });
}
function tolt() {
    $("#blm").empty();
    for (var a = blmsany[parseInt($("#toby").val(), 10)], t = 1; t <= a; t++) {
        var o = '<option value="' + t + '" ';
        0 == t && (o += " selected "), (o += ">" + t + " </option>"), $("#blm").append($(o));
  }
 
  prost();
}
function prost(){
var flg=false;	
    var a = fily[parseInt($("#toby").val())];
   fetch(a)
	    .then((a) => a.text())
        .then((a) => {	
	if (((goly =ashu((goly = a))), (goldar = goly.split(/[\n\r]+/)), 
	(gol = get_line(goly, 0)).indexOf(",") > -1)) durys = gol.split(",").join("");
		 else {
 for (var t = "", o = 0; o < gol.length; o++) gol.charCodeAt(o) > 57 && (t += gol.charCodeAt(o) - 64);
                durys = t;
            }

});
}

function jabu(a) {
    var t, o, s;
	//  a=a.replaceAll(String.fromCharCode(13)+String.fromCharCode(10),"<br>");
  	  a=a.replaceAll("\r\n","<br>");
  t = a.length;

    var r = "";	 
     for (o = 0; o < t; o++) {
        if ((s = a.charCodeAt(o)) > 31) r += String.fromCharCode(s - 2);
        else r += a[o];
    }
  return r;
}

function ashu(a) {
    var t, o, s;
    t = a.length;
    var r = "";		
    for (o = 0; o < t; o++) {
        if ((s = a.charCodeAt(o)) > 29) r += String.fromCharCode(s + 2);
        else r += a[o];
    }
r=r.replaceAll("<br>","\r\n");
    return r;
}
function sluvo() {
    var a,
        t = [],
        o = 0;
    glamas = [];
    do {
        if (((a = Math.round(dlS * Math.random())), -1 == t.indexOf(a) && a > 0)) {
            t.push(a);
            var s = [];
            s.push(a);
            var r = sluot();
            if ((s.push(r), /^[1-5]+$/.test(durys))) {
                0;
                var e = (kus = durys.substr(ofs1, dlS)).substr(a - 1, 1);
            } else 1, (durys = "");
            var n = r.indexOf(e) + 1;
            s.push(n), glamas.push(s), o++;
        }
    } while (o < kvo);
}
function sluot() {
    var a,
        t = [],
        o = 0;
    do {
        (a = Math.round(5 * Math.random())), -1 == t.indexOf(a) && a > 0 && (t.push(a), o++);
    } while (o < 5);
    return t.join("");
}
function tupoi() {
	var p1=-1;
    $("#toby").val();
    var a = $("#blm").val();
    (ofs1 = (parseInt(a, 10) - 1) * dlS), (ofs2 = (parseInt(a, 10) - 1) * dlGol);
    var t,
        o = $("#ss").val();
    (kvo = parseInt(o, 10)),
	$("#vaty").css("font-size","13px"),
        $("#vaty").text(pany[parseInt($("#toby").val(), 10)]+"  Балама# :"+($("#blm").val())),
        (ofs2 = (parseInt($("#blm").val(), 10) - 1) * dlGol),
        ($$pattern = "#^[0-9]+$#"),
        /^[1-5]+$/.test(durys) ? ((t = 0), (kus = durys.substr(ofs1, dlS))) : ((t = 1), (durys = ""));
    for (var s = "", r = "", e = 1; e <= dlGol; e++) {
        var n = ofs2 + e - t,
            l = goldar[n].trim(),
            i = (n - 1 + t) % 6,
            p = parseInt((e - 1 + t) / 6);
		
if(	i==0){ 
 	p1=l.indexOf(')');
		if((p1==-1) || (p1>6)){p1=l.indexOf('.');
				if((p1==-1)|| (p1>6)){p1=l.indexOf(' ');
			if(p1>6){p1=-1;}
			}
			}
}
else{
if(l[2] !== ')'){l=l.replace("]|",String.fromCharCode(64 + i)+ ")");}	//	alert(l);
}			
	
        0 != i && (l = 1 != t ? "&nbsp;&nbsp;&nbsp;&nbsp;" + String.fromCharCode(64 + i) + ")&nbsp;&nbsp;" + (kus[p] == i ? '√' : '▪') + l.substr(3) : "&nbsp;&nbsp;&nbsp;&nbsp;" + (l = l.replace("›", "√"))),
            (r = r +  l ),
 s+=("<div class='ram' ><span style='color:red;font-size:18px;'>"+
 (i==0?parseInt(((n + t) / 6)+1).toString()+"&nbsp;":"&nbsp;&nbsp;&nbsp;&nbsp;") +"</span>"+

 (i==0?l.replace(l.substring(1,p1+1)," "):l)+ "</div>");
    }

    $("#tupo").html("<div class='oram'>"+s+" </div>"), $("#habar").hide();
}

function goT() {
    var a;
	var p1=-1;
    for (ofs2 = (parseInt($("#blm").val(), 10) - 1) * dlGol, /^[1-5]+$/.test(durys) ? ((a = 0), (kus = durys.substr(ofs1, dlS))) : ((a = 1), (durys = "")), vv = 1; vv <= kvo; vv++) {
        var t = ofs2 + 6 * (parseInt(glamas[vv - 1][0]) - 1) + 1,
            o = goldar[t - a];
	p1=o.indexOf(')');
			if((p1==-1) || (p1>6)){p1=o.indexOf('.');
			if((p1==-1)|| (p1>6)){p1=o.indexOf(' ');
			if(p1>6){p1=-1;}
			}}

			o=o.replace(o.substring(1,p1+1)," ");
        o = "<span style='color:red;Font-size:20px;'>" + vv + "&nbsp;&nbsp;&nbsp;</span>" + o;  ///.substr(3);
        var s = [];
        s.push(o);
        var r = parseInt(glamas[vv - 1][0]) - 1;
        t = ofs2 + 6 * r + 1;
        for (var e = glamas[vv - 1][1], n = 1; n <= 5; n++) {
            var l = parseInt(e[n - 1], 10);
            (o = goldar[t + l - a].trim()),o = o.replace("›", "√"),
			o[2] != ')'?(o=o.substring(0,2)+")"+o.substr(2)):o,		
			(o = o.substr(0, 1) +  String.fromCharCode(64 + n) + ") " + o.substr(3));
       var i = (t + l - 1 + a) % 6,
                p = parseInt(glamas[vv - 1][0], 10);
            1 != a ? (o = (kus[p - 1] == i ? "√" :"▪") + o.substr(0)): (o.indexOf("√") > -1 && (glamas[vv - 1][2] = n), 
			(o = "<span style='color:red;Font-size:20px;'>&nbsp;&nbsp;&nbsp;</span>" + o)),
o=o.replaceAll("))",")").replaceAll("√√","√").replaceAll("▪▪","▪").replaceAll("√•","√").replaceAll("▪•","▪"),
			s.push(o);   
    }
        surak.push(s); 
    }
}
function pokaz() {
    (
	$("#vaty").css("font-size","12px"),nz = parseInt($("#aty").val())), $("#vaty").text(pany[parseInt($("#toby").val(), 10)]+ "  Блм# :"+($("#blm").val())+"      {"+ $("#aty").val() + "/" + $("#ss").val()+"}");
    var a = zhauaptar.charCodeAt(nz - 1) - 64;
    "x" != a.toString() && $("#rbl_" + (a - 1).toString()).prop("checked", !0), $("#sura").html(surak[nz - 1][0]);
    for (var t = 1; t <= 5; t++) $("#gup" + t).html(surak[nz - 1][t].replace("√", "▪").replace("|","  "));
    parseInt(tndu[nz - 1]) >= 2 ? ($("#rblT").hide(), $(".gup").attr("onclick", "")) : $("#rblT").show();
}
function prtkl() {
    var a,
        t,
        o,
        s = "",
        r = kvo - zhauaptar.split(/[x]/).length + 1,
        e = zhaksy.split(/[+]/).length - 1;
		$("#vaty").css("font-size","13px");
  r > 0 ? $("#vaty").html(pany[parseInt($("#toby").val(), 10)]+"  Балама# :"+($("#blm").val()) + "  - <span style='color:red;border:1px solid cyan;'>" + Math.ceil((e / kvo) * 100) + "%</span>") : $("#vaty").text(pany[parseInt($("#toby").val(), 10)] +" үзілген"), $("#mur").hide();
    for (var n = 0; n < kvo; n++) {
		a = surak[n][0];
		 s+=("<div class='ram' >"+ a + "</div>"); 
        for (var l = 1; l <= 5; l++)
            (a = surak[n][l]),
                (o = ""),
                (t = l == zhauaptar.charCodeAt(n) - 64 ? "<span style='text-decoration:underline Chocolate;color:" : "<span style='color:"),
                (o = a.indexOf('√') > -1 ? "maroon;" : l == zhauaptar.charCodeAt(n) - 64 ? "blue;" : "black;"),
                (a = (t = t + o + "'>") + a.trim() + "</span>"),
            //    s.push(a + "<br />");
 s+=("<div class='ram' >&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;"+ a.replaceAll(") )",")").replaceAll("√▪", "√").replaceAll("|"," ") + "</div>"); 
 }
    $("#tupo").html("<div class='oram'>"+s+" </div>"), $("#tupo").css("display", "block");
}

function korset(a) {
    (nz = parseInt($("#aty").val())), (index = nz - 1);
    var t = $("input[name=rbl]:checked", "#form1").val();
    t != zhauaptar[index] &&
        null != t &&
        t != parseInt(zhauaptar[index]) &&
        parseInt(tndu[index]) < 2 &&
        ((zhauaptar = zhauaptar.substr(0, index) + t + zhauaptar.substr(index + 1)),
        (tndu = tndu.substr(0, index) + (parseInt(tndu[index]) + 1) + tndu.substr(index + 1)),
        t.charCodeAt(0) - 64 == parseInt(glamas[index][2]) && ((zhaksy = zhaksy.substr(0, index) + "+" + zhaksy.substr(index + 1)), (tndu = tndu.substr(0, index) + (parseInt(tndu[index]) + 1) + tndu.substr(index + 1)))),
        1 == a ? (nz < kvo ? (nz += 1) : (nz = 1)) : nz > 1 ? (nz -= 1) : (nz = kvo),
        $("#aty").val(nz.toString());
    var o = kvo - zhauaptar.split(/[x]/).length + 1,
        s = zhaksy.split(/[+]/).length - 1;
    o > 0 && ($("#mu1").text(o.toString()), $("#mu2").text(s.toString()), $("#mur").css("display", "inline-block")), $(".ryba").prop("checked", !1), o == kvo && ($("#rblT").css("display", "none"), $("#uzu").val("Жауап")), pokaz();
}
function get_line(a, t) {
    return a.split(/[\n\r]+/)[t];
}
(/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|ipad|iris|kindle|Android|Silk|lge |maemo|midp|mmp|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows (ce|phone)|xda|xiino/i.test(
    navigator.userAgent
) ||
    /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(
        navigator.userAgent.substr(0, 4)
    )) &&
    (isMobile = !0),
    $(document).ready(function () {
    //    1 == isMobile && ketu && (window.location = "http://www.a2a777.somee.com/" + ketu + ".aspx"),
            (tndu = ""),
            (dlGol = 6 * dlS),
	 $("#vaty").css("font-size","13px"),		
 $("#vaty").text(pany[parseInt($("#toby").val(), 10)]+"  Балама# :"+(($("#blm").prop("selectedIndex")== -1)?1:($("#blm").prop("selectedIndex")))),
                    "" == goly && prost(),
            $(".gup").click(function (a) {
                $(".ryba").prop("checked", !1);
                a = a || window.event;
                var t = this.id.substr(3) - 1;
                a.preventDefault(), $("#rbl_" + t.toString()).prop("checked", !0);
            }),
            $("#toby").change(function () {
                tolt();
            }),
                     $("#blm").change(function () {
						 $("#vaty").css("font-size","13px");
        $("#vaty").text(pany[parseInt($("#toby").val(), 10)]+"  Балама# :"+($("#blm").val()));
            }),
			$("#alga").click(function () {
                korset(!0);
            }),
            $("#keri").click(function () {
                korset(!1);
            }),
            $("#pusk").click(function () {
                $("#toby").val();
                var a = $("#blm").val();
                (ofs1 = (parseInt(a, 10) - 1) * dlS), (ofs2 = (parseInt(a, 10) - 1) * dlGol);
                var t = $("#ss").val();
                kvo = parseInt(t, 10);
                var o = get_line(goly, 0);
                if (o.indexOf(",") > -1) durys = o.split(",").join("");
                else {
                    for (var s = "", r = 0; r < o.length; r++) o.charCodeAt(r) > 57 && (s += o.charCodeAt(r) - 64);
                    durys = s;
                }
                (ofs2 = (parseInt($("#blm").val(), 10) - 1) * dlGol),
                    ($$pattern = "#^[0-9]+$#"),
                    /^[1-5]+$/.test(durys) ? (0, (kus = durys.substr(ofs1, dlS))) : (1, (durys = "")),
                    (zhauaptar = "x".repeat(kvo)),
                    (zhaksy = "-".repeat(kvo)),
                    (tndu = "0".repeat(kvo)),
                    sluvo(),
                    $("#Tabl").hide(),
                    $("#aty").val("1"),
                    $("#nvg").hide(),
                    $("#uzu").val("Үзу"),
                    $("#uzu").show(),
                    $("#ishek").show(),
                    $("#gltab").show(),
                    $("#alker").show(),
                    $("#Crbu").show(),
                    (surak = []),
                    goT(),
                    pokaz();
            }),
            $("#tup").click(function () {
                "none" == $("#tupo").css("display")
                    ? (tupoi(), $("#tupo").css("display", "block"), $("#tupo").css("height", "64vh"), $("#Tabl").hide(), $("#gltab").show(), $("#Crbu").hide(), $("#pusk").hide(), $("#ura").hide(), $("#uzu").hide())
                    : ($("#tupo").css("display", "none"), $("#Tabl").show(), $("#gltab").hide(), $("#habar").show(), $("#pusk").show());
            }),
            $("#uzu").click(function () {
				$("#vaty").css("font-size","13px");
                ($("#vaty").text(pany[parseInt($("#toby").val(), 10)]+"  Балама# :"+($("#blm").val())),
          $("#mur").hide(),
                $("#uzu").val("Жабу"),
                $("#tupo").css("height", "64vh"),
                $("#ishek").hide(),
                $("#gltab").hide(),
                $("#alker").hide(),
                $("#Crbu").hide(),
                "none" == $("#tupo").css("display"))
                    ? (prtkl(), $("#tupo").css("display", "block"), $("#gltab").show())
                    : ($("#tupo").css("display", "none"),
                      $("#gltab").hide(),
                      $("#habar").show(),
                      $("#nvg").show(),
                      $("#uzu").hide(),
                      $("#Tabl").show(),
                      $("input[name=rbl]:checked", "#form1").prop("checked", !1),
                      ketu && ++kiris,
                      kiris > 3 && ketu && (window.location = "http://www.a2a777.somee.com/" + ketu + ".aspx"));
            });
    });
function izm(){
var puk;
puk=(parseInt($("#toby").val())==1)?30:25;
dlGol = 6 * puk;
return puk;
}