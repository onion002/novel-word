import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { Plus, FileText, Trash2, Upload } from 'lucide-react';
import { NovelContent, AppSettings } from '@/types';

interface ContentManagerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  novels: NovelContent[];
  settings: AppSettings;
  onSaveNovel: (novel: Omit<NovelContent, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onDeleteNovel: (id: string) => void;
  onSelectNovel: (id: string) => void;
  onUpdateSettings: (settings: Partial<AppSettings>) => void;
}

const ContentManager: React.FC<ContentManagerProps> = ({
  open,
  onOpenChange,
  novels,
  settings,
  onSaveNovel,
  onDeleteNovel,
  onSelectNovel,
  onUpdateSettings,
}) => {
  const [newNovel, setNewNovel] = useState({ title: '', content: '' });
  const [editingNovel, setEditingNovel] = useState<NovelContent | null>(null);

  const handleSaveNew = () => {
    if (newNovel.title.trim() && newNovel.content.trim()) {
      onSaveNovel(newNovel);
      setNewNovel({ title: '', content: '' });
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === 'text/plain') {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        setNewNovel({
          title: file.name.replace('.txt', ''),
          content: content,
        });
      };
      reader.readAsText(file, 'UTF-8');
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-auto">
        <DialogHeader>
          <DialogTitle>内容管理</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* 设置区域 */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">应用设置</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">文档名称</label>
                <Input
                  value={settings.documentName}
                  onChange={(e) => onUpdateSettings({ documentName: e.target.value })}
                  placeholder="yy.docx"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">用户名</label>
                <Input
                  value={settings.userName}
                  onChange={(e) => onUpdateSettings({ userName: e.target.value })}
                  placeholder="用户"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">打字速度 (毫秒)</label>
              <Input
                type="number"
                value={settings.typingSpeed}
                onChange={(e) => onUpdateSettings({ typingSpeed: parseInt(e.target.value) || 50 })}
                min="10"
                max="500"
              />
            </div>
          </div>

          <Separator />

          {/* 小说列表 */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">小说列表</h3>
            <div className="grid gap-2 max-h-40 overflow-auto">
              {novels.map((novel) => (
                <div
                  key={novel.id}
                  className={`flex items-center justify-between p-3 border rounded-lg cursor-pointer transition-colors ${
                    settings.currentNovelId === novel.id ? 'bg-blue-50 border-blue-200' : 'hover:bg-gray-50'
                  }`}
                  onClick={() => onSelectNovel(novel.id)}
                >
                  <div className="flex items-center space-x-2">
                    <FileText className="w-4 h-4" />
                    <span className="font-medium">{novel.title}</span>
                    <span className="text-sm text-gray-500">
                      ({novel.content.length} 字)
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteNovel(novel.id);
                    }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* 添加新小说 */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">添加新小说</h3>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" onClick={() => document.getElementById('file-upload')?.click()}>
                  <Upload className="w-4 h-4 mr-1" />
                  导入TXT
                </Button>
                <input
                  id="file-upload"
                  type="file"
                  accept=".txt"
                  className="hidden"
                  onChange={handleFileUpload}
                />
              </div>
            </div>
            
            <div className="space-y-3">
              <Input
                placeholder="小说标题"
                value={newNovel.title}
                onChange={(e) => setNewNovel({ ...newNovel, title: e.target.value })}
              />
              <Textarea
                placeholder="小说内容"
                value={newNovel.content}
                onChange={(e) => setNewNovel({ ...newNovel, content: e.target.value })}
                rows={8}
              />
              <Button onClick={handleSaveNew} disabled={!newNovel.title.trim() || !newNovel.content.trim()}>
                <Plus className="w-4 h-4 mr-1" />
                保存小说
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ContentManager;