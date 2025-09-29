import React, { useState } from 'react';
import { Save, Undo, Redo, Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight, List, ListOrdered } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface WordToolbarProps {
  onSaveClick: () => void;
}

const WordToolbar: React.FC<WordToolbarProps> = ({ onSaveClick }) => {
  const [activeTab, setActiveTab] = useState('开始');

  const tabs = ['文件', '开始', 'OfficePLUS', '插入', '绘图', '设计', '布局', '引用', '邮件', '审阅', '视图', '报告', 'PDF工具栏', '帮助'];

  const renderToolbarContent = () => {
    if (activeTab === '文件') {
      return (
        <div className="flex items-center space-x-2 p-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={onSaveClick}
            className="flex items-center space-x-1 px-3 py-1 text-xs hover:bg-gray-200 rounded transition-colors duration-150"
          >
            <Save className="w-4 h-4" />
            <span>保存</span>
          </Button>
        </div>
      );
    }

    return (
      <div className="flex items-center space-x-4 p-2">
        <div className="flex items-center space-x-1">
          <Button variant="ghost" size="sm" className="px-3 py-1 text-xs hover:bg-gray-200 rounded transition-colors duration-150">
            <Undo className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" className="px-3 py-1 text-xs hover:bg-gray-200 rounded transition-colors duration-150">
            <Redo className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="w-px h-6 bg-gray-300" />
        
        <div className="flex items-center space-x-1">
          <Button variant="ghost" size="sm" className="px-3 py-1 text-xs hover:bg-gray-200 rounded transition-colors duration-150">
            <Bold className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" className="px-3 py-1 text-xs hover:bg-gray-200 rounded transition-colors duration-150">
            <Italic className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" className="px-3 py-1 text-xs hover:bg-gray-200 rounded transition-colors duration-150">
            <Underline className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="w-px h-6 bg-gray-300" />
        
        <div className="flex items-center space-x-1">
          <Button variant="ghost" size="sm" className="px-3 py-1 text-xs hover:bg-gray-200 rounded transition-colors duration-150">
            <AlignLeft className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" className="px-3 py-1 text-xs hover:bg-gray-200 rounded transition-colors duration-150">
            <AlignCenter className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" className="px-3 py-1 text-xs hover:bg-gray-200 rounded transition-colors duration-150">
            <AlignRight className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="w-px h-6 bg-gray-300" />
        
        <div className="flex items-center space-x-1">
          <Button variant="ghost" size="sm" className="px-3 py-1 text-xs hover:bg-gray-200 rounded transition-colors duration-150">
            <List className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" className="px-3 py-1 text-xs hover:bg-gray-200 rounded transition-colors duration-150">
            <ListOrdered className="w-4 h-4" />
          </Button>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-gray-100 border-b border-gray-300">
      <div className="flex bg-word-blue">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`px-4 py-2 text-sm border-b-2 border-transparent hover:bg-white/20 transition-colors duration-150 text-white ${
              activeTab === tab ? 'border-white bg-white/10' : ''
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      {renderToolbarContent()}
    </div>
  );
};

export default WordToolbar;