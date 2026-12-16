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
getPlatform(); 
if (pyes==true){window.location='http://www.a2a777.somee.com/Ten.aspx';}

