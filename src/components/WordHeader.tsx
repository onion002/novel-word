import React from 'react';
import { Minimize2, Square, X, User } from 'lucide-react';
import { AppSettings } from '@/types';

interface WordHeaderProps {
  settings: AppSettings;
}

const WordHeader: React.FC<WordHeaderProps> = ({ settings }) => {
  return (
    <div className="bg-word-blue text-white h-8 flex items-center justify-between px-2 text-xs">
      {/* 左侧：Word图标 */}
      <div className="flex items-center space-x-2">
        <div className="w-4 h-4 bg-white/20 rounded flex items-center justify-center">
          <span className="text-[10px] font-bold">W</span>
        </div>
      </div>
      
      {/* 中间：文档名称 */}
      <div className="flex-1 flex justify-center">
        <span className="text-xs">{settings.documentName} - Word</span>
      </div>
      
      {/* 右侧：用户信息和窗口控制按钮 */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <span className="text-xs">{settings.userName}</span>
          <User className="w-4 h-4" />
        </div>
        
        <div className="flex items-center space-x-1">
          <button className="p-1 hover:bg-white/20 rounded">
            <Minimize2 className="w-3 h-3" />
          </button>
          <button className="p-1 hover:bg-white/20 rounded">
            <Square className="w-3 h-3" />
          </button>
          <button className="p-1 hover:bg-red-500 rounded">
            <X className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default WordHeader;