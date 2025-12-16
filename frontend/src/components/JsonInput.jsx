import { useRef, useState } from 'react';
import './JsonInput.css';

const JsonInput = ({ onJsonLoad, currentData, onRefresh }) => {
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    const reader = new FileReader();
    
    reader.onload = async (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        
        // Validate structure
        if (!parsed.nodes || !Array.isArray(parsed.nodes)) {
          alert('JSON 파싱 에러: JSON must contain a "nodes" array');
          setUploading(false);
          return;
        }
        
        await onJsonLoad(parsed);
      } catch (err) {
        alert(`JSON 파싱 에러: ${err.message}`);
      } finally {
        setUploading(false);
      }
    };
    
    reader.readAsText(file);
    
    // Reset input so same file can be selected again
    e.target.value = '';
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(currentData, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = 'acs_data.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="json-input-container">
      <h3>📋 JSON 파일</h3>
      
      <div 
        className={`file-upload-area ${uploading ? 'uploading' : ''}`} 
        onClick={() => !uploading && fileInputRef.current?.click()}
      >
        {uploading ? (
          <>
            <div className="upload-icon">⏳</div>
            <p className="upload-text">업로드 중...</p>
          </>
        ) : (
          <>
            <div className="upload-icon">📁</div>
            <p className="upload-text">클릭하여 JSON 파일 선택</p>
            <p className="upload-hint">또는 파일을 여기에 드래그</p>
          </>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          onChange={handleFileChange}
          style={{ display: 'none' }}
          disabled={uploading}
        />
      </div>

      <div className="json-input-actions">
        <button onClick={handleExport} className="btn btn-secondary">
          💾 데이터 내보내기
        </button>
        <button onClick={onRefresh} className="btn btn-secondary">
          🔄 새로고침
        </button>
      </div>

      <div className="current-data-info">
        <h4>서버 데이터 현황</h4>
        <div className="data-stats">
          <span>노드: {currentData.nodes?.length || 0}</span>
          <span>로봇: {currentData.robots?.length || 0}</span>
          <span>작업: {currentData.tasks?.length || 0}</span>
        </div>
      </div>

      <div className="server-status">
        <span className="status-dot online"></span>
        <span>서버 연결됨 (localhost:3000)</span>
      </div>
    </div>
  );
};

export default JsonInput;
