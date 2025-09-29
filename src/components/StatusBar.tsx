import React from 'react';

interface StatusBarProps {
  wordCount: number;
  currentPage: number;
  totalPages: number;
}

const StatusBar: React.FC<StatusBarProps> = ({ wordCount, currentPage, totalPages }) => {
  return (
    <div className="bg-word-blue text-white h-6 flex items-center justify-between px-4 text-xs">
      <div className="flex items-center space-x-4">
        <span>第 {currentPage} 页，共 {totalPages} 页</span>
        <span>{wordCount} 个字</span>
        <span>中文(中国)</span>
      </div>
      
      <div className="flex items-center space-x-4">
        <span>100%</span>
        <div className="flex items-center space-x-2">
          <span>操作的快捷键</span>
          <div className="w-4 h-4 bg-white/20 rounded flex items-center justify-center">
            <span className="text-[8px]">?</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatusBar;