<?php
	if($meta=="si"){
	?>
		<meta name="description" content="Sesiones, temas y demás contenido de mezclas hechas en directos o de estudio. Web personal de Miguel Ángel Cofrancesco.">
	<?php
	}else{
?>
<article>
<div id="contenidomusica">
	<nav>
	<div id="menucont">
		<p><a href="#" id="/" onclick="clickNav(this);return false">HOME</a><br><a id="yo" href="#" onclick="clickNav(this);return false">YO</a> | <a id="portfolio" href="#" onclick="clickNav(this);return false">CÓDIGO</a> | <a id="musica" style="color:#fff174">MÚSICA</a></p>
		<hr>
	</div>
	</nav>
	<section>
		<iframe width="100%" height="120" src="https://www.mixcloud.com/widget/iframe/?hide_cover=1&feed=%2Fmikicof%2Fsummer-session-2015%2F" frameborder="0" ></iframe>
	</section>
	<section>
		<iframe width="100%" height="120" src="https://www.mixcloud.com/widget/iframe/?hide_cover=1&feed=%2Fmikicof%2Fsesion-native-instruments%2F" frameborder="0" ></iframe>
	</section>
	<section>
		<iframe width="100%" height="120" src="https://www.mixcloud.com/widget/iframe/?hide_cover=1&feed=%2Fmikicof%2Ffall-session-2017%2F" frameborder="0" ></iframe>
	</section>section
</div>
</article>
<div id="arrow_box">
	<p onclick="mostrarContacto();">&gt;</p>
</div>
<?php
	}
?>