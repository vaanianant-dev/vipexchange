import React, { useState } from 'react';
import { sidebarData } from '../data';
import { ChevronDown } from 'lucide-react';
import { SidebarItem } from '../types';

export default function Sidebar() {
  const [openCategories, setOpenCategories] = useState<string[]>(['Racing Sports', 'Others', 'All Sports']);
  const [openSubMenus, setOpenSubMenus] = useState<string[]>(['Cricket']);

  const toggleCategory = (title: string) => {
    setOpenCategories(prev => 
      prev.includes(title) ? prev.filter(c => c !== title) : [...prev, title]
    );
  };

  const toggleSubMenu = (name: string, level: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setOpenSubMenus(prev => {
      const isAlreadyOpen = prev[level] === name;
      if (isAlreadyOpen) {
        return prev.slice(0, level);
      } else {
        const newOpen = prev.slice(0, level);
        newOpen[level] = name;
        return newOpen;
      }
    });
  };

  const renderItem = (item: SidebarItem, index: number, level: number = 0) => {
    const hasSub = item.subItems !== undefined;
    const isSubOpen = openSubMenus[level] === item.name;
    
    // For level 0, we use a gray background and line separators as before
    // For level > 0, we use a slightly lighter background and indentation pattern similar to original Level 3

    return (
      <div key={`${item.name}-${level}-${index}`} className={`flex flex-col ${level === 0 ? 'border-b border-black/5 last:border-0' : 'border-t border-gray-300/60'}`}>
        <div 
          onClick={(e) => hasSub && toggleSubMenu(item.name, level, e)}
          className={`flex items-center py-1.5 cursor-pointer text-[#333] transition-colors ${level === 0 ? 'px-2 hover:bg-[#c9c9c9]' : 'pl-8 pr-2 hover:bg-gradient-to-r hover:from-[#d5d5d5] hover:to-[#dfdfdf] group text-xs text-[#444]'}`}
        >
          {hasSub ? (
            <div 
              className={`mr-2 flex items-center justify-center flex-shrink-0 w-[14px] h-[14px] bg-white border border-[#6b7c93] shadow-sm group-hover:border-gray-800 transition-colors rounded-[1px] ${level > 0 ? 'ml-[-18px]' : ''}`}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-gray-700">
                <line x1="3" y1="6" x2="9" y2="6" stroke="currentColor" strokeWidth="1"/>
                {!isSubOpen && <line x1="6" y1="3" x2="6" y2="9" stroke="currentColor" strokeWidth="1"/>}
              </svg>
            </div>
          ) : (
            level === 0 ? (
              <div className="w-[14px] mr-2 flex-shrink-0"></div>
            ) : (
              <div className="flex items-center justify-center h-[16px] w-[14px] mr-2 flex-shrink-0 text-[#64768b]">
                  <svg width="12" height="14" viewBox="0 0 12 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 0V9H12" stroke="currentColor" strokeWidth="1"/>
                  </svg>
              </div>
            )
          )}
          <span className={`flex-1 break-words leading-tight ${level > 0 ? 'font-medium group-hover:text-gray-900 text-[13px] text-[#4d5b6a]' : ''}`}>{item.name}</span>
        </div>
        
        {/* Submenu with animation */}
        {hasSub && (
          <div className={`overflow-hidden transition-all duration-300 ease-in-out bg-[#e6e6e6] shadow-[inset_0_3px_5px_-3px_rgba(0,0,0,0.1)] ${isSubOpen ? 'max-h-[5000px] opacity-100' : 'max-h-0 opacity-0'}`}>
             {item.subItems!.map((sub, i) => {
               if (typeof sub === 'string') {
                 // Convert simple string to SidebarItem format and render
                 return renderItem({ name: sub }, i, level + 1);
               }
               return renderItem(sub, i, level + 1);
             })}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="w-full lg:w-60 bg-[#d9d9d9] flex flex-col border-r border-[#ccc] min-h-screen text-[13px] select-none font-sans">
      {sidebarData.map((category) => {
        const isOpen = openCategories.includes(category.title);
        
        return (
          <div key={category.title} className="flex flex-col border-b border-gray-300 shadow-sm">
            <div 
              className="bg-gradient-to-r from-red-700 via-red-600 to-red-700 hover:from-red-600 hover:to-red-600 text-yellow-100 font-bold px-3 py-2 cursor-pointer flex justify-between items-center transition-colors border-b-[1.5px] border-yellow-500 shadow-sm"
              onClick={() => toggleCategory(category.title)}
            >
              <span className="drop-shadow-sm tracking-wide">{category.title}</span>
              <ChevronDown className={`w-4 h-4 text-yellow-300 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} strokeWidth={3} />
            </div>
            
            <div
               className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[10000px] opacity-100' : 'max-h-0 opacity-0'}`}
            >
              <div className="flex flex-col">
                {category.items.map((item, i) => renderItem(item, i, 0))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
