#target illustrator

(function () {
    if (app.documents.length === 0) {
        alert("Abra o arquivo ELOON_logo_curvas.ai antes de executar este script.");
        return;
    }

    var doc = app.activeDocument;
    var textureFile = new File("/Users/user/Desktop/textura_aco_difuso_eloon-v2.png");
    var outputFile = new File("/Users/user/Desktop/ELOON_logo_textura_aplicada-v3.ai");

    if (!textureFile.exists) {
        alert("A textura não foi encontrada na Mesa.");
        return;
    }

    var saveOptions = new IllustratorSaveOptions();
    saveOptions.pdfCompatible = true;
    saveOptions.embedICCProfile = true;
    doc.saveAs(outputFile, saveOptions);

    var art = doc.artboards[doc.artboards.getActiveArtboardIndex()].artboardRect;
    var artLeft = art[0];
    var artTop = art[1];
    var artWidth = art[2] - art[0];
    var artHeight = art[1] - art[3];

    // A textura original é aproximadamente 2:1; dimensione para cobrir o artboard
    // sem criar emendas ou repetição visível.
    var textureWidth = artWidth;
    var textureHeight = artWidth / 2;
    if (textureHeight < artHeight) {
        textureHeight = artHeight;
        textureWidth = artHeight * 2;
    }
    var textureLeft = artLeft - (textureWidth - artWidth) / 2;
    var textureTop = artTop + (textureHeight - artHeight) / 2;

    function setClipping(item) {
        if (item.typename === "CompoundPathItem") {
            for (var i = 0; i < item.pathItems.length; i++) {
                item.pathItems[i].clipping = true;
            }
        } else if (item.typename === "PathItem") {
            item.clipping = true;
        }
    }

    function textureInside(source, parent, label) {
        var clipGroup = parent.groupItems.add();
        clipGroup.name = "Textura incorporada - " + label;

        var image = clipGroup.placedItems.add();
        image.file = textureFile;
        image.left = textureLeft;
        image.top = textureTop;
        image.width = textureWidth;
        image.height = textureHeight;
        image.opacity = 88;

        var mask = source.duplicate(clipGroup, ElementPlacement.PLACEATBEGINNING);
        mask.name = "Curva de recorte - " + label;
        setClipping(mask);
        mask.zOrder(ZOrderMethod.BRINGTOFRONT);
        image.zOrder(ZOrderMethod.SENDTOBACK);
        doc.selection = null;
        mask.selected = true;
        image.selected = true;
        app.executeMenuCommand("makeMask");
        if (doc.selection.length > 0 && doc.selection[0].typename === "GroupItem" && doc.selection[0].placedItems.length > 0) {
            doc.selection[0].placedItems[0].embed();
        }
        doc.selection = null;
    }

    function isMetalShape(item) {
        var b = item.geometricBounds;
        var left = b[0];
        var top = b[1];
        var right = b[2];
        var bottom = b[3];
        var width = right - left;
        var height = top - bottom;

        if (width < 70 || height < 150) return false;

        // Exclui explicitamente o emblema vermelho central.
        if (left > 650 && right < 800) return false;

        // E, L, metades do primeiro O, crescente lunar e N.
        return (right < 500) ||
               (left > 500 && right < 950) ||
               (left > 950 && right < 1190) ||
               (left > 1160);
    }

    var targets = [];
    var i;

    for (i = 0; i < doc.compoundPathItems.length; i++) {
        if (isMetalShape(doc.compoundPathItems[i])) {
            targets.push(doc.compoundPathItems[i]);
        }
    }

    for (i = 0; i < doc.pathItems.length; i++) {
        var path = doc.pathItems[i];
        if (path.parent.typename !== "CompoundPathItem" && path.filled && !path.clipping && isMetalShape(path)) {
            targets.push(path);
        }
    }

    if (targets.length < 6) {
        alert("Foram encontradas poucas curvas metálicas (" + targets.length + "). A aplicação foi interrompida.");
        return;
    }

    for (i = 0; i < targets.length; i++) {
        textureInside(targets[i], targets[i].parent, "Metal " + (i + 1));
    }

    doc.save();
    app.redraw();
    alert("Textura aplicada e incorporada. Arquivo salvo como ELOON_logo_textura_aplicada-v3.ai");
})();
