const PDFDocument = require('pdfkit');
const Scan = require('../models/Scan');

/**
 * Generate a PDF report for a given scan ID.
 * @param {express.Request} req
 * @param {express.Response} res
 */
async function generatePdf(req, res) {
  try {
    const { id } = req.params;
    const scan = await Scan.findById(id);
    if (!scan) {
      return res.status(404).json({ error: 'Scan not found' });
    }

    // Set response headers for PDF download
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${scan.plantType}_analysis_${scan._id}.pdf"`);

    const doc = new PDFDocument({ margin: 40 });
    // Pipe PDF into response
    doc.pipe(res);

    // Title
    doc.fontSize(20).text('Plant Disease Analysis Report', { align: 'center' });
    doc.moveDown();

    // Basic info
    doc.fontSize(12).text(`Plant Type: ${scan.plantType}`);
    doc.text(`File Name: ${scan.fileName}`);
    doc.text(`Date: ${scan.timestamp.toISOString().split('T')[0]}`);
    doc.moveDown();

    // Table header
    doc.fontSize(14).text('Analysis Results', { underline: true });
    doc.moveDown(0.5);
    const tableTop = doc.y;
    const colWidths = { label: 150, confidence: 100, treatment: 200 };

    // Header row
    doc.font('Helvetica-Bold');
    doc.text('Disease', doc.x, tableTop, { width: colWidths.label });
    doc.text('Confidence', doc.x + colWidths.label, tableTop, { width: colWidths.confidence });
    doc.text('Treatment', doc.x + colWidths.label + colWidths.confidence, tableTop, { width: colWidths.treatment });
    doc.moveDown();
    doc.font('Helvetica');

    // Data rows
    scan.results.forEach((r) => {
      const y = doc.y;
      doc.text(r.label, { width: colWidths.label });
      doc.text(`${(r.confidence * 100).toFixed(1)}%`, doc.x + colWidths.label, y, { width: colWidths.confidence });
      const treatmentDesc = r.treatment && r.treatment.description ? r.treatment.description : '-';
      doc.text(treatmentDesc, doc.x + colWidths.label + colWidths.confidence, y, { width: colWidths.treatment });
      doc.moveDown();
    });

    doc.end();
  } catch (err) {
    console.error('PDF generation error:', err);
    res.status(500).json({ error: 'Failed to generate PDF' });
  }
}

module.exports = { generatePdf };
