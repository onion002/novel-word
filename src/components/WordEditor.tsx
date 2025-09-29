import React, { useRef, useEffect, useState, useCallback } from 'react';
import InputMethodSimulator from './InputMethodSimulator';

interface WordEditorProps {
  novelContent: string;
  typingSpeed: number;
}

const WordEditor: React.FC<WordEditorProps> = ({ novelContent, typingSpeed }) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(false);
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showInputMethod, setShowInputMethod] = useState(false);
  const [inputMethodPosition, setInputMethodPosition] = useState({ x: 0, y: 0 });
  const [currentInput, setCurrentInput] = useState('');
  const [isEnglishMode, setIsEnglishMode] = useState(false);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    e.preventDefault();
    
    // 如果没有小说内容，不处理输入
    if (!novelContent) {
      return;
    }
    
    // Ctrl+Space 切换中英文
    if (e.ctrlKey && e.code === 'Space') {
      setIsEnglishMode(prev => !prev);
      return;
    }

    // 退格键
    if (e.key === 'Backspace' || e.key === 'Delete') {
      if (showInputMethod && currentInput.length > 0) {
        setCurrentInput(prev => prev.slice(0, -1));
      } else if (currentIndex > 0) {
        setCurrentIndex(prev => prev - 1);
        setShowInputMethod(false);
        setCurrentInput('');
      }
      return;
    }

    // ESC 键取消输入法
    if (e.key === 'Escape') {
      setShowInputMethod(false);
      setCurrentInput('');
      return;
    }

    // 空格键确认输入
    if (e.key === ' ') {
      if (showInputMethod && currentInput.length > 0) {
        // 直接输入拼音作为文本（模拟选择第一个候选词）
        handleWordSelection(currentInput);
      } else if (!showInputMethod && !isEnglishMode) {
        // 开始新的输入
        setShowInputMethod(true);
        setCurrentInput('');
        updateInputMethodPosition();
      } else {
        // 英文模式下直接输入空格
        handleWordSelection(' ');
      }
      return;
    }

    // 数字键选择候选词
    if (showInputMethod && /^[1-9]$/.test(e.key)) {
      const index = parseInt(e.key) - 1;
      handleWordSelection(currentInput, index);
      return;
    }

    // 字母输入
    if (/^[a-zA-Z]$/.test(e.key)) {
      if (isEnglishMode) {
        // 英文模式直接输入
        handleWordSelection(e.key);
      } else {
        // 中文模式累积拼音
        setCurrentInput(prev => prev + e.key.toLowerCase());
        if (!showInputMethod) {
          setShowInputMethod(true);
          updateInputMethodPosition();
        }
      }
      return;
    }

    // 其他字符直接输入
    if (e.key.length === 1) {
      handleWordSelection(e.key);
    }
  };

  const updateInputMethodPosition = useCallback(() => {
    if (editorRef.current) {
      const rect = editorRef.current.getBoundingClientRect();
      // 计算光标位置（简化版，实际应该根据文本长度计算）
      const lines = Math.floor(currentIndex / 50); // 假设每行50个字符
      const x = rect.left + 16 + ((currentIndex % 50) * 12); // 假设每个字符12px宽
      const y = rect.top + 16 + (lines * 24) + 24; // 假设行高24px
      
      setInputMethodPosition({ x, y });
    }
  }, [currentIndex]);

  const handleWordSelection = (selectedText: string, candidateIndex?: number) => {
    if (!novelContent) return;

    const textLength = selectedText.length;
    const newIndex = Math.min(currentIndex + textLength, novelContent.length);
    setCurrentIndex(newIndex);
    setShowInputMethod(false);
    setCurrentInput('');
  };

  const handleFocus = () => {
    setIsActive(true);
  };

  const handleBlur = (e: React.FocusEvent) => {
    // 如果焦点转移到输入法组件，不要失去焦点
    const relatedTarget = e.relatedTarget as HTMLElement;
    if (relatedTarget && relatedTarget.closest('.input-method-simulator')) {
      return;
    }
    
    setIsActive(false);
    setShowInputMethod(false);
    setCurrentInput('');
  };

  const handleClick = (e: React.MouseEvent) => {
    if (editorRef.current) {
      editorRef.current.focus();
      updateInputMethodPosition();
      
      // 如果有小说内容，激活编辑器
      if (novelContent) {
        setIsActive(true);
      }
    }
  };

  // 页面点击事件处理
  const handlePageClick = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement;
    
    // 如果点击的是编辑器区域或输入法组件，不处理
    if (target.closest('.word-editor') || target.closest('.input-method-simulator')) {
      return;
    }
    
    // 如果有小说内容且编辑器未激活，激活编辑器
    if (novelContent && !isActive && editorRef.current) {
      editorRef.current.focus();
      setIsActive(true);
    }
  }, [novelContent, isActive]);

  useEffect(() => {
    // 添加全局点击监听
    document.addEventListener('click', handlePageClick);
    
    return () => {
      document.removeEventListener('click', handlePageClick);
    };
  }, [handlePageClick]);

  useEffect(() => {
    if (editorRef.current && novelContent) {
      editorRef.current.focus();
    }
  }, [novelContent]);

  useEffect(() => {
    if (novelContent) {
      const textToShow = novelContent.substring(0, currentIndex);
      setDisplayedText(textToShow);
    } else {
      setDisplayedText('');
      setCurrentIndex(0);
    }
  }, [currentIndex, novelContent]);

  useEffect(() => {
    setCurrentIndex(0);
    setDisplayedText('');
    setShowInputMethod(false);
    setCurrentInput('');
  }, [novelContent]);

  useEffect(() => {
    updateInputMethodPosition();
  }, [currentIndex, updateInputMethodPosition]);

  return (
    <div className="flex-1 bg-gray-100 p-8 overflow-auto">
      <div className="max-w-4xl mx-auto bg-white word-shadow min-h-[800px] p-16 relative word-editor">
        <div
          ref={editorRef}
          className="outline-none min-h-full cursor-text relative"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onClick={handleClick}
        >
          {/* 显示的小说内容 */}
          <div className="whitespace-pre-wrap leading-6 text-base">
            {displayedText}
            {/* 光标 */}
            {isActive && (
              <span className="inline-block w-0.5 h-6 bg-black cursor-blink ml-0.5" />
            )}
          </div>

          {/* 语言模式指示器 */}
          {isActive && (
            <div className="fixed bottom-4 right-4 bg-gray-800 text-white px-2 py-1 rounded text-xs z-40">
              {isEnglishMode ? 'EN' : '中'}
            </div>
          )}

          {!novelContent && (
            <div className="absolute top-0 left-0 text-gray-400 pointer-events-none">
              点击左上角保存按钮设置小说内容，然后开始打字阅读...
              <br />
              <span className="text-xs">
                提示：点击页面任意位置开始打字，Ctrl+Space 切换中英文
              </span>
            </div>
          )}

          {novelContent && currentIndex >= novelContent.length && (
            <div className="absolute bottom-0 right-0 text-gray-400 pointer-events-none">
              小说已阅读完毕
              <br />
              <span className="text-xs">
                点击页面重新开始阅读
              </span>
            </div>
          )}

          {novelContent && !isActive && (
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-gray-400 pointer-events-none text-center">
              <div className="text-lg mb-2">点击页面任意位置开始打字阅读</div>
              <div className="text-sm">
                当前进度：{currentIndex} / {novelContent.length} 字
                ({((currentIndex / novelContent.length) * 100).toFixed(1)}%)
              </div>
            </div>
          )}
        </div>

        {/* 输入法界面 */}
        {showInputMethod && (
          <div className="input-method-simulator">
            <InputMethodSimulator
              position={inputMethodPosition}
              currentInput={currentInput}
              onWordSelect={handleWordSelection}
              onClose={() => {
                setShowInputMethod(false);
                setCurrentInput('');
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default WordEditor;