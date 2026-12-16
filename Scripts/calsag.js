function clock_form(){
	 day=new Date()
	hour=day.getHours();
	min=day.getMinutes();
	sec=day.getSeconds();			 
 
	 if (min<=9){min="0"+min;}
if (sec<=9){sec="0"+sec;}
if (hour<=9){hour="0"+hour;}
	 clock_f=hour+":"+min+":"+sec
	 document.form.f_clock.value=clock_f
         id=setTimeout("clock_form()",100)
	 }

function innerCalendarCode() {


    function montharr(m0, m1, m2, m3, m4, m5, m6, m7, m8, m9, m10, m11) {
        this[0] = m0;
        this[1] = m1;
        this[2] = m2;
        this[3] = m3;
        this[4] = m4;
        this[5] = m5;
        this[6] = m6;
        this[7] = m7;
        this[8] = m8;
        this[9] = m9;
        this[10] = m10;
        this[11] = m11;
    }

    function calendar() {
	var stro;
        var monthNames = "&#1178;ан А&#1179;п Нау       С&#1241;у Мам       Мау       Шіл       Там       &#1178;ыр &#1178;аз &#1178;ар Жел       ";
        var today = new Date();
        var thisDay;
        var monthDays = new montharr(31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31);
        year = today.getYear();
        if (year <= 200) {
            year += 1900;
        }
        thisDay = today.getDate();
        if (((year % 4 == 0) && (year % 100 != 0)) || (year % 400 == 0)) {
            monthDays[1] = 29;
        }
        nDays = monthDays[today.getMonth()];
        firstDay = today;
        firstDay.setDate(1);
        testMe = firstDay.getDate();
        if (testMe == 2) {
            firstDay.setDate(0);
        }
        startDay = firstDay.getDay();
	
    //  document.writeln("<CENTER>");
        document.write("<TABLE id='clndr' style='border-collapce:collapce; border-width:1px; background-color:silver; border-color:cyan; border-style:solid'>");
        document.write("<TR style='color:brown;font-size:8px;'><TH COLSPAN=7>");
		document.write("Бүгін : "+monthNames.substring(today.getMonth() * 10, (today.getMonth() + 1) * 10));
        document.write(". ");
        document.write(year);
        document.write("<TR style='font-size:8px;border-width:1px; color:purple; border-color:red;border-style:solid'><TH>Жек<TH>Д&#1199;й<TH>Сей<TH>С&#1241;р<TH>Бей<TH>Ж&#1201;м<TH>Сен");
        document.write("</TR >");
		document.write("<TR >");
		
	        column = 0;
        for (i = 0; i < startDay; i++) {
            document.write("<TD ></td>");
            column++;
        }
        for (i = 1; i <= nDays; i++) {
stro ="<TD style='font-size:12px;align:right; border-style:double;color:black;'";
//            document.write("<TD style='border-collapce:collapce;align:right;font-size:20px;border-style:solid'");
            if (i == thisDay){stro+=" id='den' class='ui-state-default ui-corner-all' title='<font color=maroon> Б&#1199;гінгі к&#1199;н' >"; 
                stro+="<FONT COLOR=RED><b>";
   } else stro+=">";
   document.write(stro);
       ///   document.write(">");
            document.write(i);
            if (i == thisDay) {
                document.write("</b></FONT>");
            }
            column++;
            if (column == 7) {
                document.write("<TR>");
                column = 0;
            }}
            document.write("</Td>");
        document.write("</Td>");

		 document.write("<TR style='font-size:10px;color:brown;'><TH COLSPAN=7>");
		  document.write("Қазір уақыт: ");
        	 document.write("<form style='background-color:silver' name=form metod='get'>");
        	 document.write("<input type=text style='background-color:silver; font-color:maroon;font-weight:bold; font-si0e:22px; align:center;' name=f_clock maxlength=8 size=6>");
        	 document.write("</form>");
	 clock_form();				
		  document.write("</TABLE>");
//  document.writeln("</CENTER>");
  

	
    }

 calendar();
 }