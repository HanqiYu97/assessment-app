'use client';
import { useState, useEffect } from 'react';
import Tabs from '../components/Tabs';
console.log('Tabs import:', Tabs);
console.log('typeof Tabs:', typeof Tabs);
import OutputButton from '../components/OutputButton';

console.log('OutputButton component:', OutputButton);
console.log('OutputButton type:', typeof OutputButton)

export default function HomePage() {
  const [tabsData, setTabsData] = useState([]);

  useEffect(() => {
    const savedTabs = localStorage.getItem('tabs');
    if (savedTabs) setTabsData(JSON.parse(savedTabs));
  }, []);

  const handleTabsChange = (newTabs) => {
    setTabsData(newTabs);
    localStorage.setItem('tabs', JSON.stringify(newTabs));
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Welcome to Assessment App</h1>
      <p>Edit your tabs below and generate HTML output:</p>

      {/* Tabs 编辑器 */}
      <Tabs onChange={handleTabsChange} />

      {/* 输出 HTML */}
      <OutputButton tabs={tabsData} />
    </div>
  );
}
