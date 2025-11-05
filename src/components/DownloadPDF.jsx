import html2pdf from 'html2pdf.js';

const DownloadPDF = () => {
  const handleDownload = () => {
    const element = document.getElementById('report-section');
    html2pdf().from(element).save('comparison-report.pdf');
  };

  return (
    <div className="text-center mt-3">
      <button className="btn btn-success" onClick={handleDownload}>
        📄 Download PDF
      </button>
    </div>
  );
};

export default DownloadPDF;
