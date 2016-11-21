<?php require_once('twitter.php'); ?>
<!DOCTYPE>
<html>
	<head>
<?php 
if(isset($_GET['state']) && $_GET['state']!="" && $_GET['state']!="/"){
	$meta="si";
	require($_GET['state'].".php");
}else{
	?>
		<meta name="description" content="Web personal de Miguel Ángel Cofrancesco. Información personal y de contacto, portfolio de mis trabajos y archivo de mezclas y sesiones.">
	<?php
}
?>
		<meta name="author" content="Miguel Ángel Cofrancesco Araújo">
		<meta name="robots" CONTENT="NOODP">
		<meta name="viewport" content="width=device-width, user-scalable=no, initial-scale=1">
		<meta name="apple-mobile-web-app-capable" content="yes" />
		<meta name="apple-mobile-web-app-title" content="MACofrancesco" />
		<meta name="apple-mobile-web-app-status-bar-style" content="black" />
		<meta name="apple-touch-fullscreen" content="yes">
		<meta charset="UTF-8"/>
		<title><?php if(isset($_GET['title']) && $_GET['title']!=""){ echo($_GET['title']);?> | <?php } ?>Miguel Ángel Cofrancesco</title>
		<link rel="shortcut icon" type="image/png" href="favicon.png" />
		<link rel="apple-touch-icon-precomposed" href="favicon.png"/>
		<link href='http://fonts.googleapis.com/css?family=Open+Sans:300italic,400italic,400,300,600' rel='stylesheet' type='text/css'>
		<link rel="stylesheet" href="style.css" type="text/css" />
		<link rel="stylesheet" href="mobile.css" type="text/css"/>
		<script src="history.js/scripts/bundled/html4+html5/native.history.js" type="text/javascript"></script>
		<script src="//ajax.googleapis.com/ajax/libs/jquery/1.11.1/jquery.min.js"></script>
		<script src="script.js" type="text/javascript"></script>
		<script type="text/javascript">

  var _gaq = _gaq || [];
  _gaq.push(['_setAccount', 'UA-34524504-2']);
  _gaq.push(['_trackPageview']);

  (function() {
    var ga = document.createElement('script'); ga.type = 'text/javascript'; ga.async = true;
    ga.src = ('https:' == document.location.protocol ? 'https://' : 'http://') + 'stats.g.doubleclick.net/dc.js';
    var s = document.getElementsByTagName('script')[0]; s.parentNode.insertBefore(ga, s);
  })();

  		</script>
  		<style type="text/css"></style>
	</head>
	<body>
		<div id="fondo"<?php if(isset($_GET['state']) && $_GET['state']!="" && $_GET['state']!="contenidoportfolio"){ ?> style="background-image:url('fondo<?php echo($_GET['state']); ?>.jpg');opacity:1"<?php }else { ?>style="background-color:white;opacity:1"<?php } ?>></div>
		<?php require_once('lateral.php'); ?>
		<div id="contenedor">
			<div id="contenido">
				<?php 
					if(isset($_GET['state']) && $_GET['state']!="" && $_GET['state']!="/"){
						$meta="no";
						require($_GET['state'].".php");
					}else{
						require('menu.php');
					}
				?>
			</div>
		</div>
	</body>
</html>