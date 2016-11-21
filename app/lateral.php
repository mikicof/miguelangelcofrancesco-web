<aside>
	
<div id="lateral">
			<section>
			<img src="logo.png" class="logo"/>
			<div class="datos" style="margin-top:-30px">
				<header>
				<p style="font-size:15px; font-weight: 400; text-shadow: 0px 1px black;">Miguel Ángel Cofrancesco</p>
				<p>Programador, Técnico, DJ, ya te imaginas el resto...</p>
				</header>
			</div>
			</section>
			<section>
			<div class="datos" style="text-align:right; border-bottom: 1px solid black; margin-bottom:0px; cursor:pointer" onclick="_gaq.push(['_trackEvent', 'Click', 'Lateral', 'Mail']); location.href='mailto:mikicof@me.com';">
				<p style="font-size:12px; font-weight: 400; text-shadow: 0px 1px black;"><a>Envíame un correo</a></p>
			</div>
			<div class="datos" style="text-align:right; border-bottom: 1px solid black; margin-bottom:0px; cursor:pointer" onclick="_gaq.push(['_trackEvent', 'Click', 'Lateral', 'Facebook']); window.open('http://www.facebook.com/mikicof','_blank');">
				<p style="font-size:12px; font-weight: 400; text-shadow: 0px 1px black;"><a>Mira mi Facebook</a></p>
			</div>
			<div class="datos" style="text-align:right; border-bottom: 1px solid black; cursor:pointer" onclick="_gaq.push(['_trackEvent', 'Click', 'Lateral', 'Flickr']); window.open('http://www.flickr.com/photos/mikicof','_blank');">
				<p style="font-size:12px; font-weight: 400; text-shadow: 0px 1px black;"><a>Hago fotos en Flickr</a></p>
			</div>
			<div class="datos" style="border-bottom: 1px solid black; margin-bottom:0px; cursor:pointer" onclick="_gaq.push(['_trackEvent', 'Click', 'Lateral', 'Twitter']); window.open('http://twitter.com/intent/user?screen_name=mikicof','_blank');">
				<p style="font-size:12px; text-shadow: 0px 1px black;"><span style="float: right; font-weight: 400"><a>Sígueme</a></span>Tweets míos</p>
			</div>
			</section>
<?php
for ($i = 0; $i < 10; $i++) {
	echo("<p id='tweet'><b>@mikicof</b> ".$twitter_data[$i]['text']."</p>");
}
?>
</div>
</aside>