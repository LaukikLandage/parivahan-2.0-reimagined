import React, { useState } from 'react';
import { Upload, FileText, CheckCircle2, Trash2 } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export const DocumentUpload = () => {
  const { showToast } = useAppStore();
  const [docs, setDocs] = useState([
    { name: "Form_29_Signed.pdf", size: "340 KB", status: "Verified" },
    { name: "Form_30_Notice.pdf", size: "210 KB", status: "Verified" }
  ]);

  const handleFiles = (e) => {
    const files = Array.from(e.target.files);
    files.forEach(file => {
      const sizeKB = Math.round(file.size / 1024);
      if (sizeKB > 500) {
        showToast(`File "${file.name}" exceeds 500 KB limit.`);
        return;
      }
      setDocs(prev => [...prev, { name: file.name, size: `${sizeKB} KB`, status: "Ready" }]);
      showToast(`Uploaded ${file.name} successfully.`);
    });
  };

  const removeDoc = (idx) => {
    setDocs(prev => prev.filter((_, i) => i !== idx));
    showToast("Document removed.");
  };

  return (
    <div style={{ background: '#FFFFFF', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '24px' }}>
      <h3 style={{ marginBottom: '8px' }}>Step 4: Upload Required Documents</h3>
      <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', marginBottom: '16px' }}>
        Upload signed Form 29, Form 30 & valid vehicle insurance (PDF, JPG or JPEG • Max 500 KB per file).
      </p>

      <div className="doc-dropzone" style={{ border: '2px dashed var(--color-border-strong)', borderRadius: 'var(--radius-lg)', padding: '32px', textAlign: 'center', backgroundColor: 'var(--color-background)', position: 'relative' }}>
        <Upload style={{ width: '48px', height: '48px', color: 'var(--color-primary)', margin: '0 auto 12px auto' }} />
        <h4>Drag & drop files or browse</h4>
        <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>Accepted formats: PDF / JPG / JPEG • Maximum 500 KB</p>
        <input 
          type="file" 
          className="doc-file-input" 
          multiple 
          onChange={handleFiles} 
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }}
        />
      </div>

      <div className="doc-preview-list" style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {docs.map((doc, idx) => (
          <div key={idx} className="doc-preview-row" style={{ background: '#FFFFFF', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: 'var(--radius-sm)', backgroundColor: 'var(--color-blue-100)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FileText size={20} />
              </div>
              <div>
                <h5 style={{ fontSize: '0.9rem', margin: 0 }}>{doc.name}</h5>
                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{doc.size} • {doc.status}</span>
              </div>
            </div>
            <button className="btn-remove-doc" onClick={() => removeDoc(idx)} style={{ background: 'transparent', border: 'none', color: 'var(--color-danger)', cursor: 'pointer' }}>
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
