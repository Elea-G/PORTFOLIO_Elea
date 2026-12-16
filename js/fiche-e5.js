/* fiche-e5.js — affiche la fiche E5 avec PDF.js.
   Les liens du PDF s'ouvrent dans un NOUVEL ONGLET (LinkTarget.BLANK). */
import * as pdfjsLib from './pdfjs/pdf.min.mjs';

globalThis.pdfjsLib = pdfjsLib; // pdf_viewer.mjs en a besoin
var viewerLib = await import('./pdfjs/pdf_viewer.mjs');

var PDF_URL = encodeURI('documents/Epreuve E5 - BTS SIO 2026.pdf');

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL('./pdfjs/pdf.worker.min.mjs', import.meta.url).href;

var container = document.getElementById('viewerContainer');
var eventBus = new viewerLib.EventBus();
var linkService = new viewerLib.PDFLinkService({
    eventBus: eventBus,
    externalLinkTarget: viewerLib.LinkTarget.BLANK,   // nouvel onglet
    externalLinkRel: 'noopener noreferrer'
});
var viewer = new viewerLib.PDFViewer({
    container: container,
    viewer: document.getElementById('viewer'),
    eventBus: eventBus,
    linkService: linkService
});
linkService.setViewer(viewer);

function fit() { viewer.currentScaleValue = 'page-width'; }
eventBus.on('pagesinit', fit);
window.addEventListener('resize', fit);

try {
    // isEvalSupported:false : compatible avec la politique de sécurité (pas de eval)
    var pdf = await pdfjsLib.getDocument({ url: PDF_URL, isEvalSupported: false }).promise;
    viewer.setDocument(pdf);
    linkService.setDocument(pdf, null);
} catch (e) {
    document.getElementById('fiche-message').hidden = false;
}