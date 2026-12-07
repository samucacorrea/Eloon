var doc = app.activeDocument;
var destino = new File('/Users/user/Desktop/ELOON_logo_curvas.ai');
var opcoes = new IllustratorSaveOptions();
opcoes.compatibility = Compatibility.ILLUSTRATOR17;
opcoes.pdfCompatible = true;
opcoes.compressed = true;
opcoes.embedICCProfile = true;
doc.saveAs(destino, opcoes);
