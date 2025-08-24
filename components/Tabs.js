// components/Tabs.js
'use client';
import { useState, useEffect } from 'react';

function TabsComponent({ onChange }) {
  const [tabs, setTabs] = useState([{ id: 1, title: 'Tab 1', content: 'Content 1' }]);

  useEffect(() => {
    const saved = localStorage.getItem('tabs');
    if (saved) setTabs(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('tabs', JSON.stringify(tabs));
    if (onChange) onChange(tabs);
  }, [tabs, onChange]);

  const addTab = () => setTabs([...tabs, { id: Date.now(), title: `Tab ${tabs.length + 1}`, content: 'New content' }]);
  const removeTab = (id) => setTabs(tabs.filter(t => t.id !== id));
  const updateTab = (id, field, value) => setTabs(tabs.map(t => t.id === id ? { ...t, [field]: value } : t));

  return (
    <div>
      {tabs.map(tab => (
        <div key={tab.id} style={{ border: '1px solid #000', margin: '5px', padding: '5px' }}>
          <input value={tab.title} onChange={e => updateTab(tab.id, 'title', e.target.value)} />
          <textarea value={tab.content} onChange={e => updateTab(tab.id, 'content', e.target.value)} />
          <button onClick={() => removeTab(tab.id)}>Remove</button>
        </div>
      ))}
      <button onClick={addTab}>Add Tab</button>
    </div>
  );
}

export default TabsComponent; // 确保这是最后一行