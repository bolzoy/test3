import React, { useState, useRef } from 'react';
import { FileLocator } from '../../model/FileLocator';

interface MessageInputProps {
  onSendMessage: (text: string, attachments: FileLocator[]) => void;
}

export const MessageInput: React.FC<MessageInputProps> = ({ onSendMessage }) => {
  const [text, setText] = useState('');
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const processFiles = async (files: File[]): Promise<FileLocator[]> => {
    return Promise.all(
      files.map(async (file) => {
        const dataUrl = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(file);
        });
        
        return new FileLocator(
          file.name,
          dataUrl,
          file.type,
          file.size
        );
      })
    );
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      setSelectedFiles(prev => [...prev, ...Array.from(files)]);
    }
  };

  const handleAttachClick = () => {
    fileInputRef.current?.click();
  };

  const removeFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() && selectedFiles.length === 0) return;
    
    const attachments = await processFiles(selectedFiles);
    onSendMessage(text, attachments);
    setText('');
    setSelectedFiles([]);
  };
  
  return (
    <form className="message-input" onSubmit={handleSubmit}>
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*,video/*,application/pdf"
        onChange={handleFileSelect}
        style={{ display: 'none' }}
      />
      <button
        type="button"
        className="icon-button"
        aria-label="Attach"
        onClick={handleAttachClick}
      >
        📎
      </button>
      
      {selectedFiles.length > 0 && (
        <div className="file-preview">
          {selectedFiles.map((file, i) => (
            <span key={i} className="file-chip">
              {file.name}
              <button onClick={() => removeFile(i)}>✕</button>
            </span>
          ))}
        </div>
      )}
      
      <input
        type="text"
        placeholder="输入消息..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="input-field"
      />
      <button type="submit" className="icon-button" aria-label="Send">✉️</button>
    </form>
  );
};
