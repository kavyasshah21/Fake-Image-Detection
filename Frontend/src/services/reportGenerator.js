
// import jsPDF from 'jspdf';
// import { api } from './api';

// function resolveImageUrl(url) {
//   if (!url) return null;

//   if (typeof url === 'object') {
//     url = url.url || url.imageUrl || url.path || url.data || null;
//   }

//   if (typeof url !== 'string' || !url.trim()) return null;

//   if (
//     url.startsWith('data:') ||
//     url.startsWith('http://') ||
//     url.startsWith('https://') ||
//     url.startsWith('blob:')
//   ) {
//     return url;
//   }

//   return api.resolveUrl(url);
// }

// async function loadImageAsDataUrl(url) {
//   if (!url) return null;

//   if (typeof url !== 'string') return null;

//   if (url.startsWith('data:')) return url;

//   try {
//     const response = await fetch(url, { mode: 'cors' });

//     if (!response.ok) return null;

//     const blob = await response.blob();

//     return new Promise((resolve) => {
//       const reader = new FileReader();

//       reader.onloadend = () => resolve(reader.result);
//       reader.onerror = () => resolve(null);

//       reader.readAsDataURL(blob);
//     });
//   } catch {
//     return null;
//   }
// }

// function normalizeConfidence(value) {
//   if (value == null || isNaN(value)) return null;

//   const num = typeof value === 'string' ? parseFloat(value) : value;

//   return num <= 1 ? num * 100 : num;
// }

// function formatTimestamp(ts) {
//   if (!ts) return null;

//   try {
//     const date = new Date(ts);

//     if (isNaN(date.getTime())) return null;

//     return date.toLocaleString();
//   } catch {
//     return null;
//   }
// }

// function formatFileSize(bytes) {
//   if (bytes == null || isNaN(bytes)) return null;

//   if (bytes < 1024) return `${bytes} B`;

//   if (bytes < 1024 * 1024) {
//     return `${(bytes / 1024).toFixed(1)} KB`;
//   }

//   return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
// }

// export async function generateReport(analysisData) {
//   const {
//     originalImage,
//     heatmapImage,
//     overlayImage,
//     detectionResult,
//     filename,
//     fileSize,
//     fileType,
//     timestamp,
//   } = analysisData;

//   const heatmap = detectionResult?.heatmap || {};

//   const reportOriginalImage =
//     heatmap.originalImage || originalImage;

//   const reportHeatmapImage =
//     heatmap.image || heatmapImage;

//   const reportOverlayImage =
//     heatmap.overlay || overlayImage;

//   const result =
//     detectionResult?.prediction?.class ||
//     detectionResult?.result?.prediction?.class ||
//     (typeof detectionResult?.result === 'string'
//       ? detectionResult.result
//       : null) ||
//     detectionResult?.classification ||
//     detectionResult?.class ||
//     null;

//   const confidence = normalizeConfidence(
//     detectionResult?.prediction?.confidence ??
//     detectionResult?.result?.prediction?.confidence ??
//     detectionResult?.confidence ??
//     detectionResult?.confidenceScore
//   );

//   const modelAccuracy =
//     detectionResult?.modelAccuracy != null
//       ? normalizeConfidence(detectionResult.modelAccuracy)
//       : null;

// const status =
//   detectionResult?.reportStatus ||
//   detectionResult?.status ||
//   detectionResult?.result?.reportStatus ||
//   (detectionResult?.success === true ||
//    detectionResult?.result?.success === true
//     ? 'Completed'
//     : 'Not available');


//   const description =
//     detectionResult?.description ||
//     detectionResult?.analysis ||
//     detectionResult?.reasoning ||
//     detectionResult?.geminiReport?.executiveSummary ||
//     null;

//   const analysisTs = formatTimestamp(
//     timestamp ||
//     detectionResult?.timestamp ||
//     detectionResult?.analysisTimestamp ||
//     detectionResult?.createdAt ||
//     detectionResult?.created_at ||
//     detectionResult?.detectedAt ||
//     detectionResult?.updatedAt
//   );

//   const doc = new jsPDF('p', 'mm', 'a4');

//   const pageWidth = doc.internal.pageSize.getWidth();
//   const pageHeight = doc.internal.pageSize.getHeight();

//   const margin = 20;
//   const contentWidth = pageWidth - 2 * margin;

//   let y = margin;

//   // === Header ===
//   doc.setFontSize(10);
//   doc.setTextColor(100);
//   doc.text('Image Authenticity Analysis Report', margin, y);

//   y += 5;

//   doc.setFontSize(8);
//   doc.text(`Generated: ${new Date().toLocaleString()}`, margin, y);

//   y += 8;

//   doc.setDrawColor(15, 76, 117);
//   doc.setLineWidth(0.5);
//   doc.line(margin, y, pageWidth - margin, y);

//   y += 10;

//   // === Project Logo ===
//   try {
//     const logoDataUrl = await loadImageAsDataUrl(
//       window.location.origin + '/deepfake-logo.svg'
//     );

//     if (logoDataUrl) {
//       doc.addImage(logoDataUrl, 'PNG', margin, y, 15, 15);
//     }
//   } catch {
//     // Skip logo if it fails.
//   }

//   doc.setFontSize(16);
//   doc.setTextColor(15, 76, 117);
//   doc.setFont(undefined, 'bold');

//   doc.text('AI Deepfake Image Detection', margin + 20, y + 8);

//   doc.setFontSize(9);
//   doc.setFont(undefined, 'normal');
//   doc.setTextColor(80);

//   doc.text(
//     'Image Authenticity Analysis Report',
//     margin + 20,
//     y + 14
//   );

//   y += 25;

//   // === Section: Detection Result ===
//   y = addSectionHeader(
//     doc,
//     'Detection Result',
//     margin,
//     y,
//     pageWidth
//   );

//   y = addField(
//     doc,
//     'Classification',
//     result || 'Not available',
//     margin,
//     y,
//     contentWidth
//   );

//   y = addField(
//     doc,
//     'Confidence Score',
//     confidence != null
//       ? `${confidence.toFixed(1)}%`
//       : 'Not available',
//     margin,
//     y,
//     contentWidth
//   );

//   if (modelAccuracy != null) {
//     y = addField(
//       doc,
//       'Model Accuracy',
//       `${modelAccuracy.toFixed(1)}%`,
//       margin,
//       y,
//       contentWidth
//     );
//   }

//   y = addField(
//     doc,
//     'Analysis Status',
//     status,
//     margin,
//     y,
//     contentWidth
//   );

//   y += 5;

//   // === Section: Image Information ===
//   y = addSectionHeader(
//     doc,
//     'Image Information',
//     margin,
//     y,
//     pageWidth
//   );

//   y = addField(
//     doc,
//     'Filename',
//     filename || 'Not available',
//     margin,
//     y,
//     contentWidth
//   );

//   y = addField(
//     doc,
//     'Format',
//     fileType ||
//       (filename
//         ? filename.split('.').pop().toUpperCase()
//         : 'Not available'),
//     margin,
//     y,
//     contentWidth
//   );

//   y = addField(
//     doc,
//     'File Size',
//     formatFileSize(fileSize) || 'Not available',
//     margin,
//     y,
//     contentWidth
//   );

//   y += 5;

//   // === Section: Visualizations ===
//   y = addSectionHeader(
//     doc,
//     'Visualizations',
//     margin,
//     y,
//     pageWidth
//   );

//   const imageWidth = (contentWidth - 10) / 3;
//   const imageHeight = imageWidth * 0.75;

//   const positions = [
//     margin,
//     margin + imageWidth + 5,
//     margin + 2 * (imageWidth + 5),
//   ];

//   const labels = [
//     'Original Image',
//     'Detection Heatmap',
//     'Heatmap Overlay',
//   ];

//   const imageUrls = [
//     reportOriginalImage,
//     reportHeatmapImage,
//     reportOverlayImage,
//   ];

//   // Load images.
//   const loadedImages = await Promise.all(
//     imageUrls.map(async (url) => {
//       const resolved = resolveImageUrl(url);

//       if (!resolved) return null;

//       return await loadImageAsDataUrl(resolved);
//     })
//   );

//   // Check if a new page is needed.
//   if (y + imageHeight + 15 > pageHeight - margin) {
//     doc.addPage();
//     y = margin;
//   }

//   for (let i = 0; i < 3; i++) {
//     const xPos = positions[i];
//     const label = labels[i];
//     const imgData = loadedImages[i];

//     doc.setFontSize(8);
//     doc.setFont(undefined, 'bold');
//     doc.setTextColor(60);

//     doc.text(label, xPos, y);

//     doc.setFont(undefined, 'normal');

//     if (imgData) {
//       try {
//         const imageFormat = imgData.startsWith('data:image/png')
//           ? 'PNG'
//           : 'JPEG';

//         doc.addImage(
//           imgData,
//           imageFormat,
//           xPos,
//           y + 3,
//           imageWidth,
//           imageHeight
//         );
//       } catch {
//         doc.setFillColor(240, 240, 240);

//         doc.rect(
//           xPos,
//           y + 3,
//           imageWidth,
//           imageHeight,
//           'F'
//         );

//         doc.setFontSize(7);
//         doc.setTextColor(150);

//         doc.text(
//           'Image not available',
//           xPos + imageWidth / 2 - 15,
//           y + 3 + imageHeight / 2
//         );
//       }
//     } else {
//       doc.setFillColor(240, 240, 240);

//       doc.rect(
//         xPos,
//         y + 3,
//         imageWidth,
//         imageHeight,
//         'F'
//       );

//       doc.setFontSize(7);
//       doc.setTextColor(150);

//       if (i === 0) {
//         doc.text(
//           'Image not available',
//           xPos + imageWidth / 2 - 15,
//           y + 3 + imageHeight / 2
//         );
//       } else {
//         doc.text(
//           'Not provided for',
//           xPos + imageWidth / 2 - 18,
//           y + 3 + imageHeight / 2 - 2
//         );

//         doc.text(
//           'this analysis',
//           xPos + imageWidth / 2 - 15,
//           y + 3 + imageHeight / 2 + 4
//         );
//       }
//     }
//   }

//   y += imageHeight + 15;

//   // === Section: Analysis Description ===
//   if (y + 20 > pageHeight - margin) {
//     doc.addPage();
//     y = margin;
//   }

//   y = addSectionHeader(
//     doc,
//     'Analysis Description',
//     margin,
//     y,
//     pageWidth
//   );

//   const descriptionText =
//     description ||
//     generateDefaultDescription(result, confidence, filename);

//   y = addWrappedText(
//     doc,
//     descriptionText,
//     margin,
//     y,
//     contentWidth,
//     10
//   );

//   y += 5;

//   // === Footer ===
//   const pageCount = doc.internal.getNumberOfPages();

//   for (let i = 1; i <= pageCount; i++) {
//     doc.setPage(i);

//     doc.setFontSize(7);
//     doc.setTextColor(150);

//     doc.text(
//       `AI Deepfake Image Detection - Page ${i} of ${pageCount}`,
//       pageWidth / 2 - 20,
//       pageHeight - 8
//     );
//   }

//   // === Download ===
//   const reportName = `deepfake-report-${
//     filename ? filename.replace(/\.[^.]+$/, '') : 'image'
//   }-${Date.now()}.pdf`;

//   doc.save(reportName);
// }

// function addSectionHeader(doc, title, margin, y, pageWidth) {
//   if (y + 10 > doc.internal.pageSize.getHeight() - 20) {
//     doc.addPage();
//     y = 20;
//   }

//   doc.setFontSize(12);
//   doc.setFont(undefined, 'bold');
//   doc.setTextColor(15, 76, 117);

//   doc.text(title, margin, y);

//   doc.setDrawColor(15, 76, 117);
//   doc.setLineWidth(0.3);

//   doc.line(margin, y + 2, pageWidth - margin, y + 2);

//   doc.setFont(undefined, 'normal');

//   return y + 8;
// }

// function addField(doc, label, value, margin, y, contentWidth) {
//   if (y + 8 > doc.internal.pageSize.getHeight() - 20) {
//     doc.addPage();
//     y = 20;
//   }

//   doc.setFontSize(9);
//   doc.setFont(undefined, 'bold');
//   doc.setTextColor(60);

//   doc.text(`${label}:`, margin, y);

//   doc.setFont(undefined, 'normal');
//   doc.setTextColor(40);

//   const labelWidth = doc.getTextWidth(`${label}: `);

//   doc.text(
//     String(value),
//     margin + labelWidth,
//     y
//   );

//   return y + 7;
// }

// function addWrappedText(doc, text, margin, y, contentWidth, fontSize) {
//   doc.setFontSize(fontSize);
//   doc.setTextColor(40);

//   const lines = doc.splitTextToSize(text, contentWidth);

//   for (const line of lines) {
//     if (y + 6 > doc.internal.pageSize.getHeight() - 20) {
//       doc.addPage();
//       y = 20;
//     }

//     doc.text(line, margin, y);
//     y += 5;
//   }

//   return y;
// }

// function generateDefaultDescription(result, confidence, filename) {
//   const classification = result || 'unknown';

//   const confidenceStr =
//     confidence != null
//       ? `${confidence.toFixed(1)}%`
//       : 'not reported';

//   return `The submitted image${
//     filename ? ` "${filename}"` : ''
//   } was analyzed by the image authenticity detection system and classified as ${classification}. The reported confidence score was ${confidenceStr}.`;
// }





import jsPDF from "jspdf";
import { api } from "./api";

const REPORT_SECTIONS = [
  ["executiveSummary", "Executive Summary"],
  ["modelPredictionAndConfidence", "Model Prediction and Confidence"],
  ["classProbabilityAnalysis", "Class Probability Analysis"],
  ["numericalAttentionAnalysis", "Numerical Attention Analysis"],
  ["keyIndicatorsAndVisualPatterns", "Key Indicators and Visual Patterns"],
  ["interpretationAndLimitations", "Interpretation and Limitations"],
  ["finalAssessment", "Final Assessment"],
];

const first = (...values) =>
  values.find((value) => value !== undefined && value !== null && value !== "");

function unwrapDetection(value) {
  let current = value || {};

  for (let i = 0; i < 5; i++) {
    if (current.detectionResult && typeof current.detectionResult === "object") {
      current = current.detectionResult;
      continue;
    }

    if (
      current.result &&
      typeof current.result === "object" &&
      (
        current.result.prediction ||
        current.result.geminiReport ||
        current.result.classification
      )
    ) {
      current = current.result;
      continue;
    }

    if (current.detection && typeof current.detection === "object") {
      current = current.detection;
      continue;
    }

    break;
  }

  return current;
}

function findReport(...roots) {
  const queue = roots.filter(Boolean);
  const visited = new Set();

  while (queue.length) {
    const current = queue.shift();

    if (!current || typeof current !== "object" || visited.has(current)) {
      continue;
    }

    visited.add(current);

    for (const key of ["geminiReport", "gemini_report", "report"]) {
      const report = current[key];

      if (
        report &&
        typeof report === "object" &&
        REPORT_SECTIONS.some(([section]) => report[section])
      ) {
        return report;
      }
    }

    for (const key of [
      "result",
      "data",
      "image",
      "imageRecord",
      "detectionResult",
      "detection",
      "analysis",
    ]) {
      if (current[key] && typeof current[key] === "object") {
        queue.push(current[key]);
      }
    }
  }

  return null;
}

function resolveImageUrl(value) {
  if (!value) return null;

  if (typeof value === "object") {
    value = value.url || value.imageUrl || value.path || value.secure_url || value.data;
  }

  if (typeof value !== "string" || !value.trim()) return null;

  if (/^(data:|https?:\/\/|blob:)/i.test(value)) return value;

  return api.resolveUrl(value);
}

async function loadImageAsDataUrl(url) {
  if (!url) return null;
  if (url.startsWith("data:")) return url;

  try {
    const response = await fetch(url, { credentials: "include" });
    if (!response.ok) return null;

    const blob = await response.blob();

    return await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

function confidencePercent(value) {
  if (value === undefined || value === null || value === "") return null;

  const number = Number(value);
  if (!Number.isFinite(number)) return null;

  return number <= 1 ? number * 100 : number;
}

function probabilityPercent(value) {
  if (value && typeof value === "object") {
    value = value.probability ?? value.confidence ?? value.score ?? value.value;
  }

  if (typeof value === "string") {
    const hasPercent = value.includes("%");
    value = value.replace("%", "").trim();

    if (!Number.isFinite(Number(value))) return null;

    const number = Number(value);
    return number <= 1 && !hasPercent ? number * 100 : number;
  }

  if (typeof value !== "number" || !Number.isFinite(value)) return null;

  return value <= 1 ? value * 100 : value;
}

function asText(value) {
  if (value === undefined || value === null || value === "") return "Not available";
  if (typeof value === "string") return value;
  if (typeof value === "object") return JSON.stringify(value, null, 2);
  return String(value);
}

function formatFileSize(bytes) {
  if (bytes === undefined || bytes === null || bytes === "") return "Not available";

  const size = Number(bytes);
  if (!Number.isFinite(size) || size < 0) return "Not available";
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;

  return `${(size / (1024 * 1024)).toFixed(2)} MB`;
}

function formatTimestamp(value) {
  if (!value) return "Not available";

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleString();
}

function ensureSpace(doc, y, requiredHeight, margin = 18) {
  const pageHeight = doc.internal.pageSize.getHeight();

  if (y + requiredHeight > pageHeight - margin) {
    doc.addPage();
    return margin;
  }

  return y;
}

function addHeading(doc, title, margin, y, width) {
  y = ensureSpace(doc, y, 15, margin);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(15, 76, 117);
  doc.text(title, margin, y);

  doc.setDrawColor(15, 76, 117);
  doc.setLineWidth(0.35);
  doc.line(margin, y + 2, margin + width, y + 2);

  return y + 10;
}

function addParagraph(doc, value, margin, y, width, options = {}) {
  const fontSize = options.fontSize || 9;
  const lineHeight = options.lineHeight || 5;

  doc.setFont("helvetica", options.bold ? "bold" : "normal");
  doc.setFontSize(fontSize);
  doc.setTextColor(45, 55, 72);

  const lines = doc.splitTextToSize(asText(value), width);

  for (const line of lines) {
    y = ensureSpace(doc, y, lineHeight + 1, margin);
    doc.text(line, margin, y);
    y += lineHeight;
  }

  return y;
}

function addField(doc, label, value, margin, y, width) {
  y = ensureSpace(doc, y, 10, margin);

  doc.setFontSize(9);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(55, 65, 81);

  const labelText = `${label}:`;
  doc.text(labelText, margin, y);

  const labelWidth = doc.getTextWidth(labelText) + 3;
  const availableWidth = Math.max(25, width - labelWidth);

  doc.setFont("helvetica", "normal");
  doc.setTextColor(40, 40, 40);

  const lines = doc.splitTextToSize(asText(value), availableWidth);
  doc.text(lines[0] || "", margin + labelWidth, y);
  y += 5;

  for (let i = 1; i < lines.length; i++) {
    y = ensureSpace(doc, y, 7, margin);
    doc.text(lines[i], margin + labelWidth, y);
    y += 5;
  }

  return y + 2;
}

function addReportContent(doc, title, content, margin, y, width) {
  if (content === undefined || content === null || content === "") return y;

  y = ensureSpace(doc, y, 24, margin);
  y = addHeading(doc, title, margin, y, width);
  y = addParagraph(doc, content, margin, y, width);

  return y + 5;
}

export async function generateReport(analysisData = {}) {
  const detection = unwrapDetection(analysisData.detectionResult || {});
  const report =
    analysisData.geminiReport ||
    findReport(analysisData, detection, analysisData.detectionResult);

  const heatmap = detection.heatmap || {};

  const prediction = first(
    detection.prediction?.class,
    detection.prediction?.label,
    detection.classification,
    detection.class,
    typeof detection.result === "string" ? detection.result : null,
    detection.result?.prediction?.class,
    "Not available"
  );

  const confidence = confidencePercent(first(
    detection.prediction?.confidence,
    detection.confidence,
    detection.confidenceScore,
    detection.result?.prediction?.confidence
  ));

  const modelAccuracy = confidencePercent(detection.modelAccuracy);

  const filename = analysisData.filename || "image";
  const timestamp = first(
    analysisData.timestamp,
    detection.timestamp,
    detection.analysisTimestamp,
    detection.createdAt
  );

  const originalImage = resolveImageUrl(first(
    heatmap.originalImage,
    analysisData.originalImage,
    detection.originalImage
  ));

  const heatmapImage = resolveImageUrl(first(
    heatmap.image,
    heatmap.heatmap,
    analysisData.heatmapImage,
    detection.heatmapImage,
    detection.heatmapUrl
  ));

  const overlayImage = resolveImageUrl(first(
    heatmap.overlay,
    analysisData.overlayImage,
    detection.overlayImage,
    detection.overlayUrl
  ));

  const probabilities = first(
    detection.probabilities,
    detection.classProbabilities,
    detection.class_probabilities,
    detection.prediction?.probabilities,
    {}
  );

  const probabilityEntries = Array.isArray(probabilities)
    ? probabilities.map((item, index) => [
        item?.class || item?.label || `Class ${index + 1}`,
        probabilityPercent(item),
      ]).filter(([, value]) => value !== null)
    : Object.entries(probabilities && typeof probabilities === "object" ? probabilities : {})
        .map(([label, value]) => [label, probabilityPercent(value)])
        .filter(([, value]) => value !== null);

  const keyIndicators = Array.isArray(detection.keyIndicators)
    ? detection.keyIndicators
    : [];

  const visualPatterns = Array.isArray(detection.visualPatterns)
    ? detection.visualPatterns
    : [];

  const doc = new jsPDF("p", "mm", "a4");
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 18;
  const width = pageWidth - margin * 2;
  let y = margin;

  // ---------------- HEADER ----------------

  doc.setFont("helvetica", "bold");
  doc.setFontSize(19);
  doc.setTextColor(15, 76, 117);
  doc.text("AI Deepfake Image Detection", margin, y);

  y += 8;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(80, 80, 80);
  doc.text("Image Authenticity Analysis Report", margin, y);

  y += 6;
  doc.setFontSize(8);
  doc.text(`Generated: ${new Date().toLocaleString()}`, margin, y);

  y += 5;
  doc.setDrawColor(15, 76, 117);
  doc.line(margin, y, pageWidth - margin, y);
  y += 10;

  // ---------------- DETECTION ANALYSIS ----------------

  y = addHeading(doc, "Detection Analysis", margin, y, width);

  y = addField(doc, "Classification", prediction, margin, y, width);
  y = addField(
    doc,
    "Confidence",
    confidence === null ? "Not available" : `${confidence.toFixed(2)}%`,
    margin,
    y,
    width
  );

  if (modelAccuracy !== null) {
    y = addField(
      doc,
      "Model Evaluation Accuracy",
      `${modelAccuracy.toFixed(2)}%`,
      margin,
      y,
      width
    );
  }

  y = addField(
    doc,
    "Status",
    detection.status || "Completed",
    margin,
    y,
    width
  );

  y = addField(doc, "Filename", filename, margin, y, width);

  y = addField(
    doc,
    "Format",
    analysisData.fileType ||
      (filename.includes(".") ? filename.split(".").pop().toUpperCase() : "Not available"),
    margin,
    y,
    width
  );

  y = addField(
    doc,
    "File Size",
    formatFileSize(analysisData.fileSize),
    margin,
    y,
    width
  );

  y = addField(
    doc,
    "Analysis Timestamp",
    formatTimestamp(timestamp),
    margin,
    y,
    width
  );

  const executiveSummary = report?.executiveSummary;
  if (executiveSummary) {
    y += 3;
    y = addParagraph(doc, executiveSummary, margin, y, width);
  }

  const predictionExplanation = report?.modelPredictionAndConfidence;
  if (predictionExplanation) {
    y += 3;
    y = addParagraph(doc, predictionExplanation, margin, y, width);
  }

  y += 5;

  // ---------------- VISUAL ANALYSIS ----------------

  y = addHeading(doc, "Visual Analysis", margin, y, width);

  const images = await Promise.all([
    loadImageAsDataUrl(originalImage),
    loadImageAsDataUrl(heatmapImage),
    loadImageAsDataUrl(overlayImage),
  ]);

  const labels = ["Original Image", "Detection Heatmap", "Heatmap Overlay"];
  const gap = 4;
  const imageWidth = (width - gap * 2) / 3;
  const imageHeight = 43;

  y = ensureSpace(doc, y, imageHeight + 17, margin);

  for (let i = 0; i < images.length; i++) {
    const x = margin + i * (imageWidth + gap);
    const imageY = y + 3;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(7);
    doc.setTextColor(60, 60, 60);
    doc.text(labels[i], x, y);

    doc.setDrawColor(210, 210, 210);
    doc.rect(x, imageY, imageWidth, imageHeight);

    if (images[i]) {
      try {
        const format = images[i].startsWith("data:image/png") ? "PNG" : "JPEG";
        doc.addImage(
          images[i],
          format,
          x + 1,
          imageY + 1,
          imageWidth - 2,
          imageHeight - 2,
          undefined,
          "FAST"
        );
      } catch {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(7);
        doc.text("Image unavailable", x + 3, imageY + imageHeight / 2);
      }
    } else {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7);
      doc.setTextColor(120, 120, 120);
      doc.text("Image unavailable", x + 3, imageY + imageHeight / 2);
    }
  }

  y += imageHeight + 13;

  if (report?.numericalAttentionAnalysis) {
    y = addReportContent(
      doc,
      "Numerical Attention Analysis",
      report.numericalAttentionAnalysis,
      margin,
      y,
      width
    );
  }

  // ---------------- CLASS PROBABILITY ANALYSIS ----------------

  if (probabilityEntries.length || report?.classProbabilityAnalysis) {
    y = addHeading(doc, "Class Probability Analysis", margin, y, width);

    for (const [label, value] of probabilityEntries) {
      y = addField(doc, label, `${value.toFixed(2)}%`, margin, y, width);
    }

    if (report?.classProbabilityAnalysis) {
      y = addParagraph(doc, report.classProbabilityAnalysis, margin, y, width);
    }

    y += 5;
  }

  // ---------------- KEY INDICATORS AND VISUAL PATTERNS ----------------

  if (
    keyIndicators.length ||
    visualPatterns.length ||
    report?.keyIndicatorsAndVisualPatterns
  ) {
    y = addHeading(
      doc,
      "Key Indicators and Visual Patterns",
      margin,
      y,
      width
    );

    for (let i = 0; i < keyIndicators.length; i++) {
      const value = keyIndicators[i];
      const item = typeof value === "string" ? { name: value } : value || {};

      y = addParagraph(
        doc,
        `${i + 1}. ${item.name || "Indicator"}`,
        margin,
        y,
        width,
        { bold: true }
      );

      if (item.score !== undefined) {
        y = addParagraph(doc, `Score: ${asText(item.score)}`, margin + 4, y, width - 4);
      }

      if (item.value !== undefined) {
        y = addParagraph(doc, `Assessment: ${asText(item.value)}`, margin + 4, y, width - 4);
      }

      if (item.description) {
        y = addParagraph(doc, item.description, margin + 4, y, width - 4);
      }

      if (
        typeof value !== "string" &&
        item.score === undefined &&
        item.value === undefined &&
        !item.description
      ) {
        y = addParagraph(doc, asText(value), margin + 4, y, width - 4);
      }

      y += 2;
    }

    for (const pattern of visualPatterns) {
      y = addParagraph(doc, `• ${asText(pattern)}`, margin, y, width);
    }

    if (report?.keyIndicatorsAndVisualPatterns) {
      y += 2;
      y = addParagraph(
        doc,
        report.keyIndicatorsAndVisualPatterns,
        margin,
        y,
        width
      );
    }

    y += 5;
  }

  // ---------------- INTERPRETATION AND LIMITATIONS ----------------

  if (report?.interpretationAndLimitations) {
    y = addReportContent(
      doc,
      "Interpretation and Limitations",
      report.interpretationAndLimitations,
      margin,
      y,
      width
    );
  }

  // ---------------- FINAL ASSESSMENT ----------------

  y = addHeading(doc, "Final Assessment", margin, y, width);

  y = addParagraph(
    doc,
    report?.finalAssessment ||
      `The model classified the image as ${prediction}. ${
        confidence === null
          ? "A confidence score was not supplied."
          : `The reported confidence was ${confidence.toFixed(2)}%.`
      }`,
    margin,
    y,
    width
  );

  y += 5;

  y = addHeading(doc, "Disclaimer", margin, y, width);

  addParagraph(
    doc,
    "This report presents an automated model prediction and explanatory findings. It should not be treated as definitive forensic proof of an image's origin or authenticity.",
    margin,
    y,
    width
  );

  // ---------------- FOOTERS ----------------

  const pageCount = doc.internal.getNumberOfPages();

  for (let page = 1; page <= pageCount; page++) {
    doc.setPage(page);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    doc.setTextColor(130, 130, 130);

    doc.text(
      `AI Deepfake Image Detection | Page ${page} of ${pageCount}`,
      pageWidth / 2,
      pageHeight - 8,
      { align: "center" }
    );
  }

  const safeFilename = filename
    .replace(/\.[^.]+$/, "")
    .replace(/[^a-zA-Z0-9_-]/g, "_");

  doc.save(`deepfake-report-${safeFilename}-${Date.now()}.pdf`);
}
