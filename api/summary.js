export default function handler(req, res) {
  res.status(200).json({
    status: 'ok',
    mode: 'upload-driven',
    supportedFormats: ['.csv', '.xlsx', '.xls'],
    message: 'Upload an Excel (.xlsx/.xls) or CSV (.csv) student performance file in the dashboard to analyze marks.',
  });
}
