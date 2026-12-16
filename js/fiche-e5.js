/* fiche-e5.js — affiche la fiche E5 avec PDF.js.
   Les liens du PDF s'ouvrent dans un NOUVEL ONGLET (LinkTarget.BLANK). */
(async function () {
    'use strict';
    var message = document.getElementById('fiche-message');
    try {
        var pdfjsLib = await import('./pdfjs/pdf.min.js');
        globalThis.pdfjsLib = pdfjsLib; // pdf_viewer.js en a besoin
        var viewerLib = await import('./pdfjs/pdf_viewer.js');

        pdfjsLib.GlobalWorkerOptions.workerSrc = new URL('./pdfjs/pdf.worker.min.js', import.meta.url).href;

        var eventBus = new viewerLib.EventBus();
        var linkService = new viewerLib.PDFLinkService({
            eventBus: eventBus,
            externalLinkTarget: viewerLib.LinkTarget.BLANK,   // nouvel onglet
            externalLinkRel: 'noopener noreferrer'
        });
        var viewer = new viewerLib.PDFViewer({
            container: document.getElementById('viewerContainer'),
            viewer: document.getElementById('viewer'),
            eventBus: eventBus,
            linkService: linkService
        });
        linkService.setViewer(viewer);

        function fit() { viewer.currentScaleValue = 'page-width'; }
        eventBus.on('pagesinit', fit);
        window.addEventListener('resize', fit);

        // isEvalSupported:false : compatible avec la politique de sécurité 
        var pdf = await pdfjsLib.getDocument({
            url: encodeURI('documents/Epreuve E5 - BTS SIO 2026.pdf'),
            isEvalSupported: false
        }).promise;
        viewer.setDocument(pdf);
        linkService.setDocument(pdf, null);
    } catch (e) {
        console.error(e);
        message.hidden = false;
    }
})();