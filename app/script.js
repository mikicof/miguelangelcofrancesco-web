function preloader() {
	if (document.images) {
		var img1 = new Image();
		var img2 = new Image();
		img1.src = "http://miguelangelcofrancesco.com/fondocontenidomusica.jpg";
		img2.src = "http://miguelangelcofrancesco.com/fondocontenidoyo.jpg";
	}
}
function addLoadEvent(func) {
	var oldonload = window.onload;
	if (typeof window.onload != 'function') {
		window.onload = func;
	} else {
		window.onload = function() {
			if (oldonload) {
				oldonload();
			}
			func();
		}
	}
}
addLoadEvent(preloader);
function clickMenu(obj){
	if(window.innerHeight > window.innerWidth){
		$("#yo, #portfolio, #musica").css({
	        transform: 'translate(-500px,0px)'
	    });
	    $("#"+obj.id).css({
	        transform: 'translate(100px,0px)'
	    });
	}else{
		$("#yo, #portfolio, #musica").css({
	        transform: 'translate(0px,500px)'
	    });
	    $("#"+obj.id).css({
	        transform: 'translate(0px,-100px)'
	    });
	}
	document.getElementById('yo').style.opacity="0";
	document.getElementById('portfolio').style.opacity="0";
	document.getElementById('musica').style.opacity="0";
	setTimeout(function() {
		document.getElementById('fondo').style.opacity="0";
	}, 500);
	setTimeout(function() {
		link(obj.id);
	}, 1000);
}
function clickNav(obj){
	var State = History.getState();
	var URL = State.data.state;
	if(URL=="yo"){
		$("#texto").css({
	        transform: 'translate(0px,200px)'
	    });
		document.getElementById('contenidoyo').style.opacity="0";
	}
	if(URL=="portfolio"){
		$("#menucont").css({
	        transform: 'translate(0px,-50px)'
	    });
	    $(".item").css({
	        transform: 'translate(0px,500px)'
	    });
		document.getElementById('contenidoportfolio').style.opacity="0";
	}
	if(URL=="musica"){
		document.getElementById('contenidomusica').style.opacity="0";
	}
	setTimeout(function() {
		document.getElementById('fondo').style.opacity="0";
	}, 500);
	setTimeout(function() {
		link(obj.id);
	}, 1000);
}
function link(url){
	if(url=="/"){
		History.pushState({state:url}, "Miguel Ángel Cofrancesco", url);
	}else{
		History.pushState({state:url}, url+" | Miguel Ángel Cofrancesco", url);
	}
	return false;
}

History.Adapter.bind(window,'statechange',function(){ 
    var State = History.getState(); 
    var URL = State.data.state;
	if(URL==undefined || URL=="/"){
	 	URL="menu.php";
	 	document.getElementById('fondo').style.backgroundImage="";
	 	document.getElementById('fondo').style.backgroundColor="white";
	 	document.getElementById('fondo').style.opacity="1";
	}else if(URL=="portfolio"){
		document.getElementById('fondo').style.backgroundImage="";
	 	document.getElementById('fondo').style.backgroundColor="white";
	 	document.getElementById('fondo').style.opacity="1";
	 	URL="contenido"+URL+".php";
	}else{
	    document.getElementById('fondo').style.backgroundImage="url('fondocontenido"+URL+".jpg')";
	    setTimeout(function() {
	    	document.getElementById('fondo').style.opacity="1";
	    }, 500);
	    URL="contenido"+URL+".php";
	}
    var xmlhttp;
    if (window.XMLHttpRequest){
    	xmlhttp=new XMLHttpRequest();
    }else{
    	xmlhttp=new ActiveXObject("Microsoft.XMLHTTP");
    }
    xmlhttp.onreadystatechange=function(){
    	if (xmlhttp.readyState==4 && xmlhttp.status==200){
    		document.getElementById("contenido").innerHTML=xmlhttp.responseText;
    		_gaq.push(['_trackPageview']);
    	}
    }
    xmlhttp.open("GET",URL,true);
    xmlhttp.setRequestHeader("X-Requested-With", "XMLHttpRequest");
    setTimeout(function() {
    	xmlhttp.send();
    }, 500);
});
function mostrarContacto(){
	$("#contenido, #fondo").css({
        transform: 'translate(250px,0px)'
    });
	document.getElementById('arrow_box').innerHTML="<p onclick='ocultarContacto();'>&lt;</p>";
	document.getElementById('lateral').style.visibility="visible";
}
function ocultarContacto(){
	$("#contenido, #fondo").css({
        transform: 'translate(0px,0px)'
    });
	document.getElementById('arrow_box').innerHTML="<p onclick='mostrarContacto();'>&gt;</p>";
	setTimeout(function() {
		document.getElementById('lateral').style.visibility="hidden";
	}, 500);
}
if ("ontouchstart" in document.documentElement) {
	sheet=document.styleSheets[0];
	sheet.insertRule('.item:hover p{display:none;}', 1);
}
