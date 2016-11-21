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
	<iframe width="100%" height="180" src="https://www.mixcloud.com/widget/iframe/?embed_type=widget_standard&amp;embed_uuid=680f180c-cffd-4e15-9a3a-c6537c6db3b4&amp;feed=https%3A%2F%2Fwww.mixcloud.com%2Fmikicof%2Fsummer-session-2015%2F&amp;hide_cover=1&amp;hide_tracklist=1&amp;replace=0" frameborder="0"></iframe>
	</section>
	<section>
	<iframe width="100%" height="180" src="//www.mixcloud.com/widget/iframe/?feed=http%3A%2F%2Fwww.mixcloud.com%2Fmikicof%2Fsesion-native-instruments%2F&amp;embed_uuid=7aaeba6f-1050-421b-a29b-6d5194e71b32&amp;replace=0&amp;hide_cover=1&amp;stylecolor=0f0c0c&amp;embed_type=widget_standard&amp;hide_tracklist=1" frameborder="0"></iframe>
	</section>
</div>
</article>
<div id="arrow_box">
	<p onclick="mostrarContacto();">&gt;</p>
</div>
<?php
	}
?>