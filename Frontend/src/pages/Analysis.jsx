// // import { useState, useEffect } from 'react';
// // import { useLocation, useNavigate } from 'react-router-dom';
// // import { api } from '../services/api';
// // import { generateReport } from '../services/reportGenerator';
// // import LoadingSpinner, { ErrorBanner } from '../components/UIComponents';
// // import ConfidenceIndicator from '../components/ConfidenceIndicator';

// // function resolveImageUrl(url) {
// //   if (!url) return null;

// //   // Handle cases where the backend returns an object
// //   if (typeof url === 'object') {
// //     url =
// //       url.url ||
// //       url.imageUrl ||
// //       url.path ||
// //       url.data ||
// //       null;
// //   }

// //   // Ignore unsupported values
// //   if (typeof url !== 'string' || !url.trim()) {
// //     return null;
// //   }

// //   if (
// //     url.startsWith('data:') ||
// //     url.startsWith('http://') ||
// //     url.startsWith('https://') ||
// //     url.startsWith('blob:')
// //   ) {
// //     return url;
// //   }

// //   return api.resolveUrl(url);
// // }

// // function normalizeConfidence(value) {
// //   if (value == null || isNaN(value)) return null;
// //   const num = typeof value === 'string' ? parseFloat(value) : value;
// //   return num <= 1 ? num * 100 : num;
// // }

// // function formatFileSize(bytes) {
// //   if (!bytes) return null;
// //   if (bytes < 1024) return `${bytes} B`;
// //   if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
// //   return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
// // }

// // export default function Analysis() {
// //   const location = useLocation();
// //   const navigate = useNavigate();
// //   const [loading, setLoading] = useState(false);
// //   const [error, setError] = useState('');
// //   const [analysisData, setAnalysisData] = useState(null);
// //   const [downloadingReport, setDownloadingReport] = useState(false);

// //   const routeState = location.state;

// //   useEffect(() => {
// //     if (!routeState?.imageId) {
// //       navigate('/dashboard');
// //       return;
// //     }

// //     // If we have detection result from the dashboard, use it
// //     if (routeState.detectionResult) {
      
// //       const detection = routeState.detectionResult;
// //   const heatmap = detection.heatmap || {};

// // setAnalysisData({
// //   imageId: routeState.imageId,

// //   originalImage: resolveImageUrl(
// //     heatmap.originalImage ||
// //     routeState.originalImage
// //   ),

// //   heatmapImage: resolveImageUrl(
// //     heatmap.image ||
// //     detection.heatmapImage ||
// //     detection.heatmapUrl
// //   ),

// //   overlayImage: resolveImageUrl(
// //     heatmap.overlay ||
// //     detection.overlayImage ||
// //     detection.overlayUrl
// //   ),

// //   detectionResult: detection,
// //   filename: routeState.filename,
// //   fileSize: routeState.fileSize,
// //   fileType: routeState.fileType,
// //   timestamp: routeState.timestamp || detection.timestamp,
// //   processingTime: detection.processingTime,
// // });
    
// //     }

// //     // If coming from history, fetch full details
// //     if (routeState.fromHistory || !routeState.detectionResult) {
// //       setLoading(true);
// //       api
// //         .getImageById(routeState.imageId)
// //         .then((detail) => {
// //           const detection = detail.detection || detail.result || detail.analysis || detail.detectionResult || null;
// //           setAnalysisData({
// //             imageId: routeState.imageId,
// //             originalImage: resolveImageUrl(detail.imageUrl || detail.url || detail.originalImage || routeState.originalImage),
// //             heatmapImage: resolveImageUrl(detection?.heatmapImage || detection?.heatmap || detection?.heatmapUrl || detail.heatmapImage),
// //             overlayImage: resolveImageUrl(detection?.overlayImage || detection?.overlay || detection?.overlayUrl || detail.overlayImage),
// //             detectionResult: detection || routeState.detectionResult || {},
// //             filename: detail.filename || routeState.filename,
// //             fileSize: detail.fileSize || routeState.fileSize,
// //             fileType: detail.fileType || routeState.fileType,
// //             timestamp: detail.createdAt || detail.timestamp || routeState.timestamp,
// //             processingTime: detection?.processingTime || detail.processingTime,
// //           });
// //         })
// //         .catch((err) => {
// //           if (err.status === 401) {
// //             setError('Your session has expired. Please log in again.');
// //           } else {
// //             setError(err.message || 'Unable to load analysis details. Please try again.');
// //           }
// //         })
// //         .finally(() => setLoading(false));
// //     }
// //   }, [routeState, navigate]);

// //   async function handleDownloadReport() {
// //     if (!analysisData) return;
// //     setDownloadingReport(true);
// //     try {
// //       await generateReport(analysisData);
// //     } catch (err) {
// //       setError('Unable to generate the report. Please try again.');
// //     } finally {
// //       setDownloadingReport(false);
// //     }
// //   }

// //   if (loading) {
// //     return (
// //       <div className="analysis-page">
// //         <LoadingSpinner label="Loading analysis details..." />
// //       </div>
// //     );
// //   }

// //   if (error && !analysisData) {
// //     return (
// //       <div className="analysis-page">
// //         <ErrorBanner message={error} />
// //         <div className="analysis-back">
// //           <button onClick={() => navigate('/dashboard')} className="btn-secondary">
// //             Back to Dashboard
// //           </button>
// //         </div>
// //       </div>
// //     );
// //   }

// //   if (!analysisData) {
// //     return (
// //       <div className="analysis-page">
// //         <LoadingSpinner label="Loading analysis..." />
// //       </div>
// //     );
// //   }

// //   const detection = analysisData.detectionResult;

// // const result =
// //   detection?.prediction?.class ||
// //   detection?.result?.prediction?.class ||
// //   (typeof detection?.result === 'string' ? detection.result : null) ||
// //   detection?.classification ||
// //   (typeof detection?.class === 'string' ? detection.class : null);

// // const confidence = normalizeConfidence(
// //   detection?.prediction?.confidence ??
// //   detection?.result?.prediction?.confidence ??
// //   detection?.confidence ??
// //   detection?.confidenceScore
// // );
// //   const modelAccuracy = analysisData.detectionResult?.modelAccuracy != null
// //     ? normalizeConfidence(analysisData.detectionResult.modelAccuracy)
// //     : null;
// //   const status = analysisData.detectionResult?.status || 'completed';
// //   const description = analysisData.detectionResult?.description || analysisData.detectionResult?.analysis;
// //   const processingTime = analysisData.processingTime || analysisData.detectionResult?.processingTime;
// //   const timestamp = analysisData.timestamp || analysisData.detectionResult?.timestamp || analysisData.detectionResult?.analysisTimestamp;
// //   const originalImage = analysisData.originalImage;
// //   const heatmapImage = analysisData.heatmapImage;
// //   const overlayImage = analysisData.overlayImage;

// //   const isAIGenerated = (result || '').toUpperCase().includes('AI') ||
// //     (result || '').toUpperCase().includes('FAKE') ||
// //     (result || '').toUpperCase().includes('GENERATED');

// //   return (
// //     <div className="analysis-page">
// //       <div className="analysis-header">
// //         <h1>Analysis Complete</h1>
// //         <p>Your image has been analyzed. Review the detailed results below.</p>
// //       </div>

// //       {error && <ErrorBanner message={error} />}

// //       {/* Three-part heatmap visualization */}
// //       <div className="heatmap-section">
// //         <h2>Visual Analysis</h2>
// //         <div className="heatmap-grid">
// //           <div className="heatmap-card">
// //             <h3 className="heatmap-card-title">Original Image</h3>
// //             <div className="heatmap-image-container">
// //               {originalImage ? (
// //                 <img src={originalImage} alt="Original" className="heatmap-image" />
// //               ) : (
// //                 <div className="heatmap-placeholder">
// //                   <p>Original image is not available.</p>
// //                 </div>
// //               )}
// //             </div>
// //           </div>

// //           <div className="heatmap-card">
// //             <h3 className="heatmap-card-title">Detection Heatmap</h3>
// //             <div className="heatmap-image-container">
// //               {heatmapImage ? (
// //                 <img src={heatmapImage} alt="Heatmap" className="heatmap-image" />
// //               ) : (
// //                 <div className="heatmap-placeholder">
// //                   <p>Heatmap visualization is not available for this analysis.</p>
// //                 </div>
// //               )}
// //             </div>
// //           </div>

// //           <div className="heatmap-card">
// //             <h3 className="heatmap-card-title">Heatmap Overlay</h3>
// //             <div className="heatmap-image-container">
// //               {overlayImage ? (
// //                 <img src={overlayImage} alt="Overlay" className="heatmap-image" />
// //               ) : (
// //                 <div className="heatmap-placeholder">
// //                   <p>Overlay visualization is not available for this analysis.</p>
// //                 </div>
// //               )}
// //             </div>
// //           </div>
// //         </div>
// //       </div>

// //       {/* Detection result summary */}
// //       <div className="analysis-summary-section">
// //         <h2>Detection Analysis</h2>
// //         <div className="analysis-summary-grid">
// //           <div className="analysis-confidence-panel">
// //             <ConfidenceIndicator value={confidence} />
// //             {modelAccuracy != null && (
// //               <div className="model-accuracy-block">
// //                 <p className="model-accuracy-label">Model Accuracy</p>
// //                 <p className="model-accuracy-value">{modelAccuracy.toFixed(1)}%</p>
// //                 <p className="model-accuracy-note">Measured during model evaluation</p>
// //               </div>
// //             )}
// //           </div>

// //           <div className="analysis-details-panel">
// //             <div className="detail-row">
// //               <span className="detail-label">Classification</span>
// //               <span className={`detail-value detail-result ${isAIGenerated ? 'result-ai-text' : 'result-real-text'}`}>
// //                 {result || 'Not available'}
// //               </span>
// //             </div>
// //             <div className="detail-row">
// //               <span className="detail-label">Status</span>
// //               <span className="detail-value">{status}</span>
// //             </div>
// //             <div className="detail-row">
// //               <span className="detail-label">Filename</span>
// //               <span className="detail-value">{analysisData.filename || 'Not available'}</span>
// //             </div>
// //             <div className="detail-row">
// //               <span className="detail-label">Format</span>
// //               <span className="detail-value">
// //                 {analysisData.fileType || (analysisData.filename ? analysisData.filename.split('.').pop().toUpperCase() : 'Not available')}
// //               </span>
// //             </div>
// //             <div className="detail-row">
// //               <span className="detail-label">File Size</span>
// //               <span className="detail-value">{formatFileSize(analysisData.fileSize) || 'Not available'}</span>
// //             </div>
// //             {processingTime && (
// //               <div className="detail-row">
// //                 <span className="detail-label">Processing Time</span>
// //                 <span className="detail-value">{processingTime}</span>
// //               </div>
// //             )}
// //             {timestamp && (
// //               <div className="detail-row">
// //                 <span className="detail-label">Analysis Timestamp</span>
// //                 <span className="detail-value">{new Date(timestamp).toLocaleString()}</span>
// //               </div>
// //             )}
// //           </div>
// //         </div>

// //         {description && (
// //           <div className="analysis-description-block">
// //             <h3>Analysis Description</h3>
// //             <p>{description}</p>
// //           </div>
// //         )}
// //       </div>

// //       {/* Actions */}
// //       <div className="analysis-actions">
// //         <button
// //           onClick={handleDownloadReport}
// //           className="btn-primary btn-download-report"
// //           disabled={downloadingReport}
// //         >
// //           {downloadingReport ? 'Generating Report...' : 'Download Report'}
// //         </button>
// //         <button onClick={() => navigate('/dashboard')} className="btn-secondary">
// //           New Analysis
// //         </button>
// //         <button onClick={() => navigate('/history')} className="btn-secondary">
// //           View History
// //         </button>
// //       </div>
// //     </div>
// //   );
// // }


















// import { useEffect, useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import { api } from "../services/api";
// import { generateReport } from "../services/reportGenerator";
// import LoadingSpinner, { ErrorBanner } from "../components/UIComponents";
// import ConfidenceIndicator from "../components/ConfidenceIndicator";

// const REPORT_SECTIONS = [
//   ["executiveSummary", "Executive Summary"],
//   ["modelPredictionAndConfidence", "Model Prediction and Confidence"],
//   ["classProbabilityAnalysis", "Class Probability Analysis"],
//   ["numericalAttentionAnalysis", "Numerical Attention Analysis"],
//   ["keyIndicatorsAndVisualPatterns", "Key Indicators and Visual Patterns"],
//   ["interpretationAndLimitations", "Interpretation and Limitations"],
//   ["finalAssessment", "Final Assessment"],
// ];

// const first = (...values) =>
//   values.find((value) => value !== undefined && value !== null && value !== "");

// function unwrapDetection(value) {
//   let current = value || {};

//   for (let i = 0; i < 5; i++) {
//     if (current.detectionResult && typeof current.detectionResult === "object") {
//       current = current.detectionResult;
//       continue;
//     }

//     if (
//       current.result &&
//       typeof current.result === "object" &&
//       (
//         current.result.prediction ||
//         current.result.geminiReport ||
//         current.result.classification ||
//         current.result.probabilities
//       )
//     ) {
//       current = current.result;
//       continue;
//     }

//     if (current.detection && typeof current.detection === "object") {
//       current = current.detection;
//       continue;
//     }

//     break;
//   }

//   return current;
// }

// function findReport(...roots) {
//   const queue = roots.filter(Boolean);
//   const visited = new Set();

//   while (queue.length) {
//     const current = queue.shift();

//     if (!current || typeof current !== "object" || visited.has(current)) {
//       continue;
//     }

//     visited.add(current);

//     for (const key of ["geminiReport", "gemini_report", "report"]) {
//       const report = current[key];

//       if (
//         report &&
//         typeof report === "object" &&
//         REPORT_SECTIONS.some(([section]) => report[section])
//       ) {
//         return report;
//       }
//     }

//     for (const key of [
//       "result",
//       "data",
//       "image",
//       "imageRecord",
//       "detectionResult",
//       "detection",
//       "analysis",
//     ]) {
//       if (current[key] && typeof current[key] === "object") {
//         queue.push(current[key]);
//       }
//     }
//   }

//   return null;
// }

// function imageUrl(value) {
//   if (!value) return null;

//   if (typeof value === "object") {
//     value = value.url || value.imageUrl || value.path || value.secure_url || value.data;
//   }

//   if (typeof value !== "string" || !value.trim()) return null;

//   if (/^(data:|https?:\/\/|blob:)/i.test(value)) return value;

//   return api.resolveUrl(value);
// }

// function confidencePercent(value) {
//   if (value === undefined || value === null || value === "") return null;

//   const number = Number(value);
//   if (!Number.isFinite(number)) return null;

//   return number <= 1 ? number * 100 : number;
// }

// function probabilityPercent(value) {
//   if (value && typeof value === "object") {
//     value = value.probability ?? value.confidence ?? value.score ?? value.value;
//   }

//   if (typeof value === "string") {
//     const hasPercent = value.includes("%");
//     value = value.replace("%", "").trim();

//     if (!Number.isFinite(Number(value))) return null;

//     const number = Number(value);
//     return number <= 1 && !hasPercent ? number * 100 : number;
//   }

//   if (typeof value !== "number" || !Number.isFinite(value)) return null;

//   return value <= 1 ? value * 100 : value;
// }

// function textValue(value) {
//   if (value === undefined || value === null || value === "") {
//     return "Not available";
//   }

//   if (typeof value === "object") return JSON.stringify(value, null, 2);

//   return String(value);
// }

// function fileSize(bytes) {
//   if (bytes === undefined || bytes === null || bytes === "") {
//     return "Not available";
//   }

//   const size = Number(bytes);

//   if (!Number.isFinite(size) || size < 0) return "Not available";
//   if (size < 1024) return `${size} B`;
//   if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;

//   return `${(size / (1024 * 1024)).toFixed(2)} MB`;
// }

// export default function Analysis() {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const routeState = location.state || {};

//   const [analysisData, setAnalysisData] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [downloading, setDownloading] = useState(false);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     let cancelled = false;

//     async function loadAnalysis() {
//       const passed = routeState.detectionResult || routeState.result || null;
//       const imageId = first(
//         routeState.imageId,
//         routeState.imageRecord?._id,
//         routeState.imageRecord?.id
//       );

//       if (!passed && !imageId) {
//         navigate("/dashboard", { replace: true });
//         return;
//       }

//       if (passed) {
//         const detection = unwrapDetection(passed);
//         const report = findReport(passed, detection, routeState.imageRecord);
//         const heatmap = detection.heatmap || {};

//         setAnalysisData({
//           imageId,
//           detectionResult: detection,
//           geminiReport: report,
//           reportStatus: first(
//             detection.reportStatus,
//             passed?.reportStatus,
//             report ? "generated" : null
//           ),
//           originalImage: imageUrl(first(
//             routeState.originalImage,
//             heatmap.originalImage,
//             detection.originalImage,
//             routeState.imageRecord?.imageUrl
//           )),
//           heatmapImage: imageUrl(first(
//             heatmap.image,
//             heatmap.heatmap,
//             detection.heatmapImage,
//             detection.heatmapUrl
//           )),
//           overlayImage: imageUrl(first(
//             heatmap.overlay,
//             detection.overlayImage,
//             detection.overlayUrl
//           )),
//           filename: first(
//             routeState.filename,
//             routeState.imageRecord?.filename,
//             routeState.imageRecord?.fileName,
//             "Unknown"
//           ),
//           fileSize: routeState.fileSize,
//           fileType: routeState.fileType,
//           timestamp: first(
//             routeState.timestamp,
//             routeState.imageRecord?.createdAt,
//             detection.timestamp
//           ),
//           processingTime: detection.processingTime,
//         });

//         if (!routeState.fromHistory) return;
//       }

//       if (!imageId) return;

//       setLoading(true);
//       setError("");

//       try {
//         const response = await api.getImageById(imageId);
//         if (cancelled) return;

//         const record = response?.image ?? response?.imageRecord ?? response;

//         const rawDetection = first(
//           record?.detectionResult,
//           record?.detection,
//           record?.result,
//           record?.analysis,
//           passed
//         );

//         const detection = unwrapDetection(rawDetection);
//         const report = findReport(response, record, rawDetection, detection);
//         const heatmap = detection.heatmap || {};

//         setAnalysisData({
//           imageId,
//           detectionResult: detection,
//           geminiReport: report,
//           reportStatus: first(
//             detection.reportStatus,
//             record?.reportStatus,
//             report ? "generated" : null
//           ),
//           originalImage: imageUrl(first(
//             heatmap.originalImage,
//             record?.imageUrl,
//             record?.originalImage,
//             routeState.originalImage
//           )),
//           heatmapImage: imageUrl(first(
//             heatmap.image,
//             heatmap.heatmap,
//             detection.heatmapImage,
//             detection.heatmapUrl,
//             record?.heatmapImage
//           )),
//           overlayImage: imageUrl(first(
//             heatmap.overlay,
//             detection.overlayImage,
//             detection.overlayUrl,
//             record?.overlayImage
//           )),
//           filename: first(record?.filename, record?.fileName, routeState.filename, "Unknown"),
//           fileSize: first(record?.fileSize, routeState.fileSize),
//           fileType: first(record?.fileType, routeState.fileType),
//           timestamp: first(record?.createdAt, record?.timestamp, routeState.timestamp),
//           processingTime: detection.processingTime || record?.processingTime,
//         });
//       } catch (err) {
//         if (!cancelled) {
//           setError(err.message || "Unable to load the saved analysis.");
//         }
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     }

//     loadAnalysis();

//     return () => {
//       cancelled = true;
//     };
//   }, [routeState, navigate]);

//   if (loading && !analysisData) {
//     return (
//       <main className="analysis-page">
//         <LoadingSpinner label="Loading analysis..." />
//       </main>
//     );
//   }

//   if (!analysisData) {
//     return (
//       <main className="analysis-page">
//         {error ? <ErrorBanner message={error} /> : <p>No analysis result is available.</p>}
//         <button onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
//       </main>
//     );
//   }

//   const detection = analysisData.detectionResult || {};
//   const report = analysisData.geminiReport || findReport(detection, analysisData);

//   const prediction = first(
//     detection.prediction?.class,
//     detection.prediction?.label,
//     detection.classification,
//     detection.class,
//     typeof detection.result === "string" ? detection.result : null,
//     detection.result?.prediction?.class,
//     "Not available"
//   );

//   const confidence = confidencePercent(first(
//     detection.prediction?.confidence,
//     detection.confidence,
//     detection.confidenceScore,
//     detection.result?.prediction?.confidence
//   ));

//   const modelAccuracy = confidencePercent(detection.modelAccuracy);

//   const probabilities = first(
//     detection.probabilities,
//     detection.classProbabilities,
//     detection.class_probabilities,
//     detection.prediction?.probabilities,
//     {}
//   );

//   const probabilityEntries = Array.isArray(probabilities)
//     ? probabilities.map((item, index) => [
//         item?.class || item?.label || `Class ${index + 1}`,
//         probabilityPercent(item),
//       ]).filter(([, value]) => value !== null)
//     : Object.entries(probabilities && typeof probabilities === "object" ? probabilities : {})
//         .map(([label, value]) => [label, probabilityPercent(value)])
//         .filter(([, value]) => value !== null);

//   const keyIndicators = Array.isArray(detection.keyIndicators)
//     ? detection.keyIndicators
//     : [];

//   const visualPatterns = Array.isArray(detection.visualPatterns)
//     ? detection.visualPatterns
//     : [];

//   const reportStatus = report
//     ? "Available"
//     : analysisData.reportStatus === "failed"
//       ? "Unavailable"
//       : "Not provided";

//   const isAiLike = /AI|FAKE|GENERATED|SYNTHETIC/i.test(String(prediction));

//   async function handleDownload() {
//     setDownloading(true);
//     setError("");

//     try {
//       await generateReport({
//         ...analysisData,
//         geminiReport: report,
//         reportStatus: analysisData.reportStatus,
//         detectionResult: {
//           ...detection,
//           geminiReport: report,
//           reportStatus: analysisData.reportStatus,
//         },
//       });
//     } catch (err) {
//       setError(err.message || "Unable to generate the PDF report.");
//     } finally {
//       setDownloading(false);
//     }
//   }

//   const reportText = (key) => {
//     const value = report?.[key];
//     return typeof value === "string" ? value.trim() : "";
//   };

//   return (
//     <main className="analysis-page">
//       <header className="analysis-header">
//         <h1>Analysis Complete</h1>
//         <p>Your image has been analyzed. The model results and explanatory findings are shown below.</p>
//       </header>

//       {error && <ErrorBanner message={error} />}

//       {/* Visual figures appear together once. */}
//       <section className="analysis-section">
//         <h2>Visual Analysis</h2>
//         <div className="figure-grid">
//           {[
//             ["Original Image", analysisData.originalImage],
//             ["Detection Heatmap", analysisData.heatmapImage],
//             ["Heatmap Overlay", analysisData.overlayImage],
//           ].map(([title, image]) => (
//             <article className="analysis-card" key={title}>
//               <h3>{title}</h3>
//               {image ? (
//                 <img className="analysis-figure" src={image} alt={title} />
//               ) : (
//                 <div className="figure-placeholder">{title} is not available.</div>
//               )}
//             </article>
//           ))}
//         </div>
//         {reportText("numericalAttentionAnalysis") && (
//           <article className="analysis-card explanation-card">
//             <h3>Numerical Attention Analysis</h3>
//             <p>{reportText("numericalAttentionAnalysis")}</p>
//           </article>
//         )}
//       </section>

//       {/* ML values and explanatory summary share one result section. */}
//       <section className="analysis-section">
//         <h2>Detection Analysis</h2>
//         {reportText("executiveSummary") && (
//           <article className="analysis-card explanation-card">
//             <h3>Executive Summary</h3>
//             <p>{reportText("executiveSummary")}</p>
//           </article>
//         )}

//         <div className="summary-grid">
//           <article className="analysis-card confidence-card">
//             <ConfidenceIndicator value={confidence} />
//             <p className="muted">Model confidence</p>
//             {modelAccuracy !== null && (
//               <p className="muted">Evaluation accuracy: {modelAccuracy.toFixed(2)}%</p>
//             )}
//           </article>

//           <article className="analysis-card details-card">
//             {[
//               ["Classification", String(prediction)],
//               ["Confidence", confidence === null ? "Not available" : `${confidence.toFixed(2)}%`],
//               ["Status", textValue(detection.status || "Completed")],
//               ["Filename", textValue(analysisData.filename)],
//               ["Format", textValue(analysisData.fileType || (
//                 analysisData.filename?.includes(".")
//                   ? analysisData.filename.split(".").pop().toUpperCase()
//                   : null
//               ))],
//               ["File size", fileSize(analysisData.fileSize)],
//               ["Processing time", textValue(analysisData.processingTime || detection.processingTime)],
//               ["Timestamp", analysisData.timestamp ? new Date(analysisData.timestamp).toLocaleString() : "Not available"],
//             ].map(([label, value]) => (
//               <div className="detail-row" key={label}>
//                 <span>{label}</span>
//                 <strong className={label === "Classification" ? (isAiLike ? "ai-text" : "real-text") : ""}>
//                   {value}
//                 </strong>
//               </div>
//             ))}
//           </article>
//         </div>

//         {reportText("modelPredictionAndConfidence") && (
//           <article className="analysis-card explanation-card">
//             <h3>Model Prediction and Confidence</h3>
//             <p>{reportText("modelPredictionAndConfidence")}</p>
//           </article>
//         )}

//         {(detection.description || detection.analysis || detection.reasoning) && (
//           <article className="analysis-card explanation-card">
//             <h3>Model Reasoning</h3>
//             <p>{textValue(detection.description || detection.analysis || detection.reasoning)}</p>
//           </article>
//         )}
//       </section>

//       {/* Model probability figures and their explanation share one heading. */}
//       <section className="analysis-section">
//         <h2>Class Probability Analysis</h2>
//         {probabilityEntries.length ? (
//           <div className="probability-grid">
//             {probabilityEntries.map(([label, value]) => (
//               <article className="analysis-card" key={label}>
//                 <div className="probability-heading">
//                   <strong>{label}</strong>
//                   <strong>{value.toFixed(2)}%</strong>
//                 </div>
//                 <div className="probability-track">
//                   <span style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
//                 </div>
//               </article>
//             ))}
//           </div>
//         ) : (
//           <article className="analysis-card muted">
//             Class probability figures were not returned by the model.
//           </article>
//         )}
//         {reportText("classProbabilityAnalysis") && (
//           <article className="analysis-card explanation-card">
//             <h3>Probability Interpretation</h3>
//             <p>{reportText("classProbabilityAnalysis")}</p>
//           </article>
//         )}
//       </section>

//       {/* Model indicators and generated visual findings are combined. */}
//       <section className="analysis-section">
//         <h2>Key Indicators and Visual Patterns</h2>

//         {keyIndicators.length > 0 && (
//           <div className="indicator-grid">
//             {keyIndicators.map((value, index) => {
//               const item = typeof value === "string" ? { name: value } : value || {};
//               return (
//                 <article className="analysis-card" key={`${item.name || "indicator"}-${index}`}>
//                   <h3>{item.name || `Indicator ${index + 1}`}</h3>
//                   {item.score !== undefined && <p><strong>Score:</strong> {textValue(item.score)}</p>}
//                   {item.value !== undefined && <p><strong>Assessment:</strong> {textValue(item.value)}</p>}
//                   {item.description && <p>{textValue(item.description)}</p>}
//                   {typeof value !== "string" &&
//                     item.score === undefined &&
//                     item.value === undefined &&
//                     !item.description && <p>{textValue(value)}</p>}
//                 </article>
//               );
//             })}
//           </div>
//         )}

//         {visualPatterns.length > 0 && (
//           <ul className="pattern-list">
//             {visualPatterns.map((item, index) => (
//               <li key={index}>{textValue(item)}</li>
//             ))}
//           </ul>
//         )}

//         {reportText("keyIndicatorsAndVisualPatterns") && (
//           <article className="analysis-card explanation-card">
//             <h3>Detailed Interpretation</h3>
//             <p>{reportText("keyIndicatorsAndVisualPatterns")}</p>
//           </article>
//         )}

//         {!keyIndicators.length &&
//           !visualPatterns.length &&
//           !reportText("keyIndicatorsAndVisualPatterns") && (
//             <article className="analysis-card muted">
//               No separate key indicators or visual-pattern findings were returned.
//             </article>
//           )}
//       </section>

//       <section className="analysis-section">
//         <h2>Interpretation and Limitations</h2>
//         {reportText("interpretationAndLimitations") ? (
//           <article className="analysis-card explanation-card">
//             <p>{reportText("interpretationAndLimitations")}</p>
//           </article>
//         ) : (
//           <article className="analysis-card muted">
//             No additional interpretation or limitations were provided.
//           </article>
//         )}
//       </section>

//       <section className="analysis-section">
//         <h2>Final Assessment</h2>
//         {reportText("finalAssessment") ? (
//           <article className="analysis-card final-card">
//             <p>{reportText("finalAssessment")}</p>
//           </article>
//         ) : (
//           <article className="analysis-card muted">
//             {`The model classified the image as ${prediction}. ${
//               confidence === null
//                 ? "A confidence score was not supplied."
//                 : `The reported confidence was ${confidence.toFixed(2)}%.`
//             }`}
//           </article>
//         )}
//         <p className="disclaimer">
//           This is an automated assessment, not definitive forensic proof of an image's origin or authenticity.
//         </p>
//       </section>

//       {!report && (
//         <div className="report-notice">
//           The explanatory report was not included in the response. Available model results are displayed above.
//           Check that the backend returns and saves the complete report object.
//         </div>
//       )}

//       <nav className="analysis-actions">
//         <button onClick={handleDownload} disabled={downloading}>
//           {downloading ? "Preparing Report..." : "Download Report"}
//         </button>
//         <button onClick={() => navigate("/dashboard")}>New Analysis</button>
//         <button onClick={() => navigate("/history")}>View History</button>
//       </nav>

//       <style>{`
//         .analysis-page {
//           width: min(1180px, 100%);
//           margin: 0 auto;
//           padding: 28px 22px 48px;
//           box-sizing: border-box;
//           color: var(--text-color, #e5e7eb);
//         }
//         .analysis-header { text-align: center; margin-bottom: 30px; }
//         .analysis-header h1 { margin: 0 0 8px; }
//         .analysis-header p { color: #9ca3af; line-height: 1.6; }
//         .analysis-section { margin-top: 28px; }
//         .analysis-section > h2 { font-size: 1.15rem; margin-bottom: 14px; }
//         .figure-grid, .probability-grid, .indicator-grid {
//           display: grid;
//           grid-template-columns: repeat(3, minmax(0, 1fr));
//           gap: 16px;
//         }
//         .analysis-card {
//           min-width: 0;
//           padding: 18px;
//           border: 1px solid #30394b;
//           border-radius: 12px;
//           background: var(--card-background, #111827);
//           overflow-wrap: anywhere;
//         }
//         .analysis-card h3 { margin: 0 0 12px; font-size: 1rem; }
//         .analysis-figure {
//           display: block;
//           width: 100%;
//           height: 230px;
//           object-fit: contain;
//           border-radius: 8px;
//           background: #080d18;
//         }
//         .figure-placeholder {
//           min-height: 180px;
//           display: grid;
//           place-items: center;
//           text-align: center;
//           color: #9ca3af;
//         }
//         .summary-grid {
//           display: grid;
//           grid-template-columns: minmax(180px, .7fr) minmax(0, 2fr);
//           gap: 16px;
//         }
//         .confidence-card {
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           justify-content: center;
//           text-align: center;
//         }
//         .details-card { padding-top: 8px; padding-bottom: 8px; }
//         .detail-row {
//           display: flex;
//           justify-content: space-between;
//           gap: 16px;
//           padding: 11px 0;
//           border-bottom: 1px solid #30394b;
//           font-size: .92rem;
//         }
//         .detail-row:last-child { border-bottom: 0; }
//         .detail-row span, .muted { color: #9ca3af; }
//         .detail-row strong { text-align: right; max-width: 65%; }
//         .ai-text { color: #fb7185; }
//         .real-text { color: #34d399; }
//         .explanation-card { margin-top: 14px; }
//         .explanation-card p, .final-card p { white-space: pre-wrap; line-height: 1.75; margin-bottom: 0; }
//         .probability-heading { display: flex; justify-content: space-between; gap: 12px; margin-bottom: 12px; }
//         .probability-track { height: 9px; background: #273449; border-radius: 999px; overflow: hidden; }
//         .probability-track span { display: block; height: 100%; background: #38bdf8; border-radius: inherit; }
//         .pattern-list { line-height: 1.8; padding-left: 22px; }
//         .pattern-list li { margin-bottom: 7px; }
//         .final-card { border-left: 4px solid #38bdf8; }
//         .disclaimer { color: #9ca3af; font-size: .82rem; line-height: 1.6; margin-top: 12px; }
//         .report-notice {
//           margin-top: 20px;
//           padding: 14px;
//           border: 1px solid #64748b;
//           border-radius: 8px;
//           line-height: 1.6;
//           color: #cbd5e1;
//         }
//         .analysis-actions {
//           display: flex;
//           justify-content: center;
//           flex-wrap: wrap;
//           gap: 12px;
//           margin-top: 28px;
//         }
//         .analysis-actions button {
//           padding: 11px 17px;
//           border: 1px solid #475569;
//           border-radius: 8px;
//           background: #111827;
//           color: #e5e7eb;
//           cursor: pointer;
//         }
//         .analysis-actions button:disabled { opacity: .6; cursor: wait; }
//         @media (max-width: 800px) {
//           .figure-grid, .probability-grid, .indicator-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
//           .summary-grid { grid-template-columns: 1fr; }
//         }
//         @media (max-width: 560px) {
//           .analysis-page { padding: 20px 12px 36px; }
//           .figure-grid, .probability-grid, .indicator-grid { grid-template-columns: 1fr; }
//         }
//       `}</style>
//     </main>
//   );
// }







import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { api } from "../services/api";
import { generateReport } from "../services/reportGenerator";
import LoadingSpinner, { ErrorBanner } from "../components/UIComponents";
import ConfidenceIndicator from "../components/ConfidenceIndicator";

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
        current.result.classification ||
        current.result.probabilities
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

function imageUrl(value) {
  if (!value) return null;

  if (typeof value === "object") {
    value = value.url || value.imageUrl || value.path || value.secure_url || value.data;
  }

  if (typeof value !== "string" || !value.trim()) return null;

  if (/^(data:|https?:\/\/|blob:)/i.test(value)) return value;

  return api.resolveUrl(value);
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

function textValue(value) {
  if (value === undefined || value === null || value === "") {
    return "Not available";
  }

  if (typeof value === "object") return JSON.stringify(value, null, 2);

  return String(value);
}

function fileSize(bytes) {
  if (bytes === undefined || bytes === null || bytes === "") {
    return "Not available";
  }

  const size = Number(bytes);

  if (!Number.isFinite(size) || size < 0) return "Not available";
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;

  return `${(size / (1024 * 1024)).toFixed(2)} MB`;
}

export default function Analysis() {
  const location = useLocation();
  const navigate = useNavigate();
  const routeState = location.state || {};

  const [page, setPage] = useState(0);
  const [analysisData, setAnalysisData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadAnalysis() {
      const passed = routeState.detectionResult || routeState.result || null;
      const imageId = first(
        routeState.imageId,
        routeState.imageRecord?._id,
        routeState.imageRecord?.id
      );

      if (!passed && !imageId) {
        navigate("/dashboard", { replace: true });
        return;
      }

      if (passed) {
        const detection = unwrapDetection(passed);
        const report = findReport(passed, detection, routeState.imageRecord);
        const heatmap = detection.heatmap || {};

        setAnalysisData({
          imageId,
          detectionResult: detection,
          geminiReport: report,
          reportStatus: first(
            detection.reportStatus,
            passed?.reportStatus,
            report ? "generated" : null
          ),
          originalImage: imageUrl(first(
            routeState.originalImage,
            heatmap.originalImage,
            detection.originalImage,
            routeState.imageRecord?.imageUrl
          )),
          heatmapImage: imageUrl(first(
            heatmap.image,
            heatmap.heatmap,
            detection.heatmapImage,
            detection.heatmapUrl
          )),
          overlayImage: imageUrl(first(
            heatmap.overlay,
            detection.overlayImage,
            detection.overlayUrl
          )),
          filename: first(
            routeState.filename,
            routeState.imageRecord?.filename,
            routeState.imageRecord?.fileName,
            "Unknown"
          ),
          fileSize: routeState.fileSize,
          fileType: routeState.fileType,
          timestamp: first(
            routeState.timestamp,
            routeState.imageRecord?.createdAt,
            detection.timestamp
          ),
          processingTime: detection.processingTime,
        });

        if (!routeState.fromHistory) return;
      }

      if (!imageId) return;

      setLoading(true);
      setError("");

      try {
        const response = await api.getImageById(imageId);
        if (cancelled) return;

        const record = response?.image ?? response?.imageRecord ?? response;

        const rawDetection = first(
          record?.detectionResult,
          record?.detection,
          record?.result,
          record?.analysis,
          passed
        );

        const detection = unwrapDetection(rawDetection);
        const report = findReport(response, record, rawDetection, detection);
        const heatmap = detection.heatmap || {};

        setAnalysisData({
          imageId,
          detectionResult: detection,
          geminiReport: report,
          reportStatus: first(
            detection.reportStatus,
            record?.reportStatus,
            report ? "generated" : null
          ),
          originalImage: imageUrl(first(
            heatmap.originalImage,
            record?.imageUrl,
            record?.originalImage,
            routeState.originalImage
          )),
          heatmapImage: imageUrl(first(
            heatmap.image,
            heatmap.heatmap,
            detection.heatmapImage,
            detection.heatmapUrl,
            record?.heatmapImage
          )),
          overlayImage: imageUrl(first(
            heatmap.overlay,
            detection.overlayImage,
            detection.overlayUrl,
            record?.overlayImage
          )),
          filename: first(record?.filename, record?.fileName, routeState.filename, "Unknown"),
          fileSize: first(record?.fileSize, routeState.fileSize),
          fileType: first(record?.fileType, routeState.fileType),
          timestamp: first(record?.createdAt, record?.timestamp, routeState.timestamp),
          processingTime: detection.processingTime || record?.processingTime,
        });
      } catch (err) {
        if (!cancelled) {
          setError(err.message || "Unable to load the saved analysis.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    setPage(0);
    loadAnalysis();

    return () => {
      cancelled = true;
    };
  }, [routeState, navigate]);

  if (loading && !analysisData) {
    return (
      <main className="analysis-page">
        <LoadingSpinner label="Loading analysis..." />
      </main>
    );
  }

  if (!analysisData) {
    return (
      <main className="analysis-page">
        {error ? <ErrorBanner message={error} /> : <p>No analysis result is available.</p>}
        <button onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
      </main>
    );
  }

  const detection = analysisData.detectionResult || {};
  const report = analysisData.geminiReport || findReport(detection, analysisData);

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

  const isAiLike = /AI|FAKE|GENERATED|SYNTHETIC/i.test(String(prediction));

  async function handleDownload() {
    setDownloading(true);
    setError("");

    try {
      await generateReport({
        ...analysisData,
        geminiReport: report,
        reportStatus: analysisData.reportStatus,
        detectionResult: {
          ...detection,
          geminiReport: report,
          reportStatus: analysisData.reportStatus,
        },
      });
    } catch (err) {
      setError(err.message || "Unable to generate the PDF report.");
    } finally {
      setDownloading(false);
    }
  }

  const reportText = (key) => {
    const value = report?.[key];
    return typeof value === "string" ? value.trim() : "";
  };

  const labels = ["Overview", "Visuals", "Model details", "Probabilities", "Indicators", "Assessment"];
  const confidenceLabel = confidence === null ? "Unavailable" : confidence.toFixed(2) + "%";

  return (
    <main className="dt-report">
      <div className="dt-head">
        <div>
          <div className="dt-label">DeepTrace / Image analysis</div>
          <h1>Detection report</h1>
        </div>
        <div className="dt-controls">
          <button onClick={() => navigate("/history")}>History</button>
          <button onClick={() => navigate("/dashboard")}>New analysis</button>
          <button className="dt-primary" onClick={handleDownload} disabled={downloading}>
            {downloading ? "Preparing PDF…" : "Download PDF"}
          </button>
        </div>
      </div>
      {error && <ErrorBanner message={error} />}
      <div className="dt-tabs" role="group" aria-label="Report sections">
        {labels.map((label, index) => (
          <button key={label} aria-current={page === index ? "step" : undefined}
            aria-controls="dt-content" onClick={() => setPage(index)}>
            {label}
          </button>
        ))}
      </div>
      <div className="dt-body" key={page} id="dt-content" role="region" aria-label={labels[page]} tabIndex={0}>
        {page === 0 && (
          <div className="dt-overview">
            <div className="dt-result">
              {analysisData.originalImage && <img src={analysisData.originalImage} alt="Analyzed upload" />}
              <span className="dt-label">Model prediction</span>
              <strong>{String(prediction)}</strong>
              <span>Confidence · {confidenceLabel}</span>
            </div>
            <article className="analysis-card">
              <h2>Summary</h2>
              <p style={{whiteSpace:"pre-wrap"}}>{reportText("executiveSummary") ||
                reportText("finalAssessment") || textValue(detection.description || detection.reasoning ||
                "No written summary is available. Open Model details to review the detection results.")}</p>
              <p className="disclaimer">A model prediction alone cannot establish an image’s authenticity.</p>
            </article>
          </div>
        )}
        {page === 1 && (<>
      <section className="analysis-section">
        <h2>Visual Analysis</h2>
        <div className="figure-grid">
          {[
            ["Original Image", analysisData.originalImage],
            ["Detection Heatmap", analysisData.heatmapImage],
            ["Heatmap Overlay", analysisData.overlayImage],
          ].map(([title, image]) => (
            <article className="analysis-card" key={title}>
              <h3>{title}</h3>
              {image ? (
                <img className="analysis-figure" src={image} alt={title} />
              ) : (
                <div className="figure-placeholder">{title} is not available.</div>
              )}
            </article>
          ))}
        </div>
        {reportText("numericalAttentionAnalysis") && (
          <article className="analysis-card explanation-card">
            <h3>Numerical Attention Analysis</h3>
            <p>{reportText("numericalAttentionAnalysis")}</p>
          </article>
        )}
      </section>
        </>)}
        {page === 2 && (<>
      <section className="analysis-section">
        <h2>Detection Analysis</h2>
        <div className="summary-grid">
          <article className="analysis-card confidence-card">
            <ConfidenceIndicator value={confidence} />
            <p className="muted">Model confidence</p>
            {modelAccuracy !== null && (
              <p className="muted">Evaluation accuracy: {modelAccuracy.toFixed(2)}%</p>
            )}
          </article>

          <article className="analysis-card details-card">
            {[
              ["Classification", String(prediction)],
              ["Confidence", confidence === null ? "Not available" : `${confidence.toFixed(2)}%`],
              ["Status", textValue(detection.status || "Completed")],
              ["Filename", textValue(analysisData.filename)],
              ["Format", textValue(analysisData.fileType || (
                analysisData.filename?.includes(".")
                  ? analysisData.filename.split(".").pop().toUpperCase()
                  : null
              ))],
              ["File size", fileSize(analysisData.fileSize)],
              ["Processing time", textValue(analysisData.processingTime || detection.processingTime)],
              ["Timestamp", analysisData.timestamp ? new Date(analysisData.timestamp).toLocaleString() : "Not available"],
            ].map(([label, value]) => (
              <div className="detail-row" key={label}>
                <span>{label}</span>
                <strong className={label === "Classification" ? (isAiLike ? "ai-text" : "real-text") : ""}>
                  {value}
                </strong>
              </div>
            ))}
          </article>
        </div>

        {reportText("modelPredictionAndConfidence") && (
          <article className="analysis-card explanation-card">
            <h3>Model Prediction and Confidence</h3>
            <p>{reportText("modelPredictionAndConfidence")}</p>
          </article>
        )}

        {(detection.description || detection.analysis || detection.reasoning) && (
          <article className="analysis-card explanation-card">
            <h3>Model Reasoning</h3>
            <p>{textValue(detection.description || detection.analysis || detection.reasoning)}</p>
          </article>
        )}
      </section>
        </>)}
        {page === 3 && (<>
      <section className="analysis-section">
        <h2>Class Probability Analysis</h2>
        {probabilityEntries.length ? (
          <div className="probability-grid">
            {probabilityEntries.map(([label, value]) => (
              <article className="analysis-card" key={label}>
                <div className="probability-heading">
                  <strong>{label}</strong>
                  <strong>{value.toFixed(2)}%</strong>
                </div>
                <div className="probability-track">
                  <span style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
                </div>
              </article>
            ))}
          </div>
        ) : (
          <article className="analysis-card muted">
            Class probability figures were not returned by the model.
          </article>
        )}
        {reportText("classProbabilityAnalysis") && (
          <article className="analysis-card explanation-card">
            <h3>Probability Interpretation</h3>
            <p>{reportText("classProbabilityAnalysis")}</p>
          </article>
        )}
      </section>
        </>)}
        {page === 4 && (<>
      <section className="analysis-section">
        <h2>Key Indicators and Visual Patterns</h2>

        {keyIndicators.length > 0 && (
          <div className="indicator-grid">
            {keyIndicators.map((value, index) => {
              const item = typeof value === "string" ? { name: value } : value || {};
              return (
                <article className="analysis-card" key={`${item.name || "indicator"}-${index}`}>
                  <h3>{item.name || `Indicator ${index + 1}`}</h3>
                  {item.score !== undefined && <p><strong>Score:</strong> {textValue(item.score)}</p>}
                  {item.value !== undefined && <p><strong>Assessment:</strong> {textValue(item.value)}</p>}
                  {item.description && <p>{textValue(item.description)}</p>}
                  {typeof value !== "string" &&
                    item.score === undefined &&
                    item.value === undefined &&
                    !item.description && <p>{textValue(value)}</p>}
                </article>
              );
            })}
          </div>
        )}

        {visualPatterns.length > 0 && (
          <ul className="pattern-list">
            {visualPatterns.map((item, index) => (
              <li key={index}>{textValue(item)}</li>
            ))}
          </ul>
        )}

        {reportText("keyIndicatorsAndVisualPatterns") && (
          <article className="analysis-card explanation-card">
            <h3>Detailed Interpretation</h3>
            <p>{reportText("keyIndicatorsAndVisualPatterns")}</p>
          </article>
        )}

        {!keyIndicators.length &&
          !visualPatterns.length &&
          !reportText("keyIndicatorsAndVisualPatterns") && (
            <article className="analysis-card muted">
              No separate key indicators or visual-pattern findings were returned.
            </article>
          )}
      </section>
        </>)}
        {page === 5 && (<>
      <section className="analysis-section">
        <h2>Final Assessment</h2>
        {reportText("finalAssessment") ? (
          <article className="analysis-card final-card">
            <p>{reportText("finalAssessment")}</p>
          </article>
        ) : (
          <article className="analysis-card muted">
            {`The model classified the image as ${prediction}. ${
              confidence === null
                ? "A confidence score was not supplied."
                : `The reported confidence was ${confidence.toFixed(2)}%.`
            }`}
          </article>
        )}
        <p className="disclaimer">
          This is an automated assessment, not definitive forensic proof of an image's origin or authenticity.
        </p>
      </section>
      <section className="analysis-section">
        <h2>Interpretation and Limitations</h2>
        {reportText("interpretationAndLimitations") ? (
          <article className="analysis-card explanation-card">
            <p>{reportText("interpretationAndLimitations")}</p>
          </article>
        ) : (
          <article className="analysis-card muted">
            No additional interpretation or limitations were provided.
          </article>
        )}
      </section>
        </>)}
      </div>
      <div className="dt-foot">
        <button disabled={page === 0} onClick={() => setPage(page - 1)}>← Previous</button>
        <span aria-live="polite">{page + 1} / {labels.length} · {labels[page]}</span>
        <button onClick={() => setPage((page + 1) % labels.length)}>
          {page === labels.length - 1 ? "Overview" : "Next →"}
        </button>
      </div>
      <style>{`
        .dt-body {
        & .analysis-section { margin-top: 28px; }
        .analysis-section > h2 { font-size: 1.15rem; margin-bottom: 14px; }
        .figure-grid, .probability-grid, .indicator-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
        }
        .analysis-card {
          min-width: 0;
          padding: 18px;
          border: 1px solid #30394b;
          border-radius: 12px;
          background: var(--card-background, #111827);
          overflow-wrap: anywhere;
        }
        .analysis-card h3 { margin: 0 0 12px; font-size: 1rem; }
        .analysis-figure {
          display: block;
          width: 100%;
          height: 230px;
          object-fit: contain;
          border-radius: 8px;
          background: #080d18;
        }
        .figure-placeholder {
          min-height: 180px;
          display: grid;
          place-items: center;
          text-align: center;
          color: #9ca3af;
        }
        .summary-grid {
          display: grid;
          grid-template-columns: minmax(180px, .7fr) minmax(0, 2fr);
          gap: 16px;
        }
        .confidence-card {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
        }
        .details-card { padding-top: 8px; padding-bottom: 8px; }
        .detail-row {
          display: flex;
          justify-content: space-between;
          gap: 16px;
          padding: 11px 0;
          border-bottom: 1px solid #30394b;
          font-size: .92rem;
        }
        .detail-row:last-child { border-bottom: 0; }
        .detail-row span, .muted { color: #9ca3af; }
        .detail-row strong { text-align: right; max-width: 65%; }
        .ai-text { color: #fb7185; }
        .real-text { color: #34d399; }
        .explanation-card { margin-top: 14px; }
        .explanation-card p, .final-card p { white-space: pre-wrap; line-height: 1.75; margin-bottom: 0; }
        .probability-heading { display: flex; justify-content: space-between; gap: 12px; margin-bottom: 12px; }
        .probability-track { height: 9px; background: #273449; border-radius: 999px; overflow: hidden; }
        .probability-track span { display: block; height: 100%; background: #38bdf8; border-radius: inherit; }
        .pattern-list { line-height: 1.8; padding-left: 22px; }
        .pattern-list li { margin-bottom: 7px; }
        .final-card { border-left: 4px solid #38bdf8; }
        .disclaimer { color: #9ca3af; font-size: .82rem; line-height: 1.6; margin-top: 12px; }
        .report-notice {
          margin-top: 20px;
          padding: 14px;
          border: 1px solid #64748b;
          border-radius: 8px;
          line-height: 1.6;
          color: #cbd5e1;
        }
        @media (max-width: 800px) {
          .figure-grid, .probability-grid, .indicator-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .summary-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 560px) {
          
          .figure-grid, .probability-grid, .indicator-grid { grid-template-columns: 1fr; }
        }

        }
        .dt-report {color:#eff6ff; width:min(1140px,100%);margin:auto;padding:12px 0;overflow-wrap:anywhere}
        .dt-report * {box-sizing:border-box}
        .dt-head,.dt-controls,.dt-foot {display:flex;align-items:center;gap:10px;flex-wrap:wrap}
        .dt-head,.dt-foot {justify-content:space-between}
        .dt-report h1 {font-size:clamp(22px,3vw,30px);margin:4px 0;letter-spacing:-.03em}
        .dt-label {font-size:11px;color:#7dd3fc;letter-spacing:.15em;text-transform:uppercase;font-weight:700}
        .dt-report button {font:inherit;font-size:14px;color:#cfdeef;background:#111c2e;border:1px solid #30435b;border-radius:9px;padding:10px 14px;cursor:pointer}
        .dt-report button:hover {border-color:#7dd3fc}
        .dt-report button:focus-visible,.dt-body:focus-visible {outline:2px solid #7dd3fc;outline-offset:2px}
        .dt-report button:disabled {opacity:.5;cursor:default}
        .dt-report .dt-primary {background:#1d63d8;color:white;border-color:#377cec}
        .dt-tabs {display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin:18px 0 10px}
        .dt-tabs button[aria-current] {color:#b6eaff;background:#103456;border-color:#3487bb}
        .dt-body {height:clamp(280px,calc(100dvh - 390px),640px);overflow:auto;scrollbar-color:#41556e transparent;padding:4px 8px 4px 0}
        .dt-body .analysis-section {margin:0}
        .dt-body h2 {margin:6px 0 14px}
        .dt-body p {line-height:1.6;margin:6px 0;color:#c6d3e4}
        .dt-body .analysis-card {background:#111b2d}
        .dt-overview {display:grid;grid-template-columns:1fr 2fr;gap:16px}
        .dt-result {background:linear-gradient(135deg,#163552,#101a2c);border:1px solid #305271;padding:22px;border-radius:14px;display:grid;align-content:center;gap:10px}
        .dt-result strong {font-size:26px}
        .dt-result img {width:100%;height:clamp(85px,16vh,180px);object-fit:contain}
        .dt-foot {margin-top:12px;color:#a7b7ce;font-size:13px}
        @media(max-width:760px){
          .dt-tabs {grid-template-columns:repeat(3,1fr)}
          .dt-report button {font-size:13px;padding:9px 7px}
          .dt-overview {grid-template-columns:1fr}
          .dt-body {height:clamp(260px,calc(100dvh - 420px),480px)}
          .dt-result {padding:14px}
        }
      `}</style>
    </main>
  );
}


