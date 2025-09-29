import React, { useState, useEffect } from 'react';
import WordHeader from '@/components/WordHeader';
import WordToolbar from '@/components/WordToolbar';
import WordEditor from '@/components/WordEditor';
import ContentManager from '@/components/ContentManager';
import StatusBar from '@/components/StatusBar';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { NovelContent, AppSettings } from '@/types';

const defaultSettings: AppSettings = {
  documentName: 'yy.docx',
  userName: '用户',
  currentNovelId: null,
  typingSpeed: 50,
};

const App: React.FC = () => {
  const [novels, setNovels] = useLocalStorage<NovelContent[]>('novels', []);
  const [settings, setSettings] = useLocalStorage<AppSettings>('settings', defaultSettings);
  const [showContentManager, setShowContentManager] = useState(false);

  const currentNovel = novels.find(novel => novel.id === settings.currentNovelId);

  const handleSaveNovel = (novelData: Omit<NovelContent, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newNovel: NovelContent = {
      ...novelData,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    setNovels(prev => [...prev, newNovel]);
    
    if (!settings.currentNovelId) {
      setSettings(prev => ({ ...prev, currentNovelId: newNovel.id }));
    }
  };

  const handleDeleteNovel = (id: string) => {
    setNovels(prev => prev.filter(novel => novel.id !== id));
    
    if (settings.currentNovelId === id) {
      const remainingNovels = novels.filter(novel => novel.id !== id);
      setSettings(prev => ({
        ...prev,
        currentNovelId: remainingNovels.length > 0 ? remainingNovels[0].id : null
      }));
    }
  };

  const handleSelectNovel = (id: string) => {
    setSettings(prev => ({ ...prev, currentNovelId: id }));
  };

  const handleUpdateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  useEffect(() => {
    document.title = `${settings.documentName} - Word`;
  }, [settings.documentName]);

  const currentWordCount = currentNovel?.content?.length || 0;

  return (
    <div className="h-screen flex flex-col bg-white">
      <WordHeader settings={settings} />
      <WordToolbar onSaveClick={() => setShowContentManager(true)} />
      <WordEditor 
        novelContent={currentNovel?.content || ''} 
        typingSpeed={settings.typingSpeed}
      />
      <StatusBar wordCount={currentWordCount} currentPage={1} totalPages={1} />
      
      <ContentManager
        open={showContentManager}
        onOpenChange={setShowContentManager}
        novels={novels}
        settings={settings}
        onSaveNovel={handleSaveNovel}
        onDeleteNovel={handleDeleteNovel}
        onSelectNovel={handleSelectNovel}
        onUpdateSettings={handleUpdateSettings}
      />
    </div>
  );
};

export default App;