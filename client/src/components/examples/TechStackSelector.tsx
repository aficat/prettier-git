import { useState } from 'react';
import TechStackSelector from '../TechStackSelector';

export default function TechStackSelectorExample() {
  const [selected, setSelected] = useState<string[]>(['react', 'ts', 'figma']);
  
  return (
    <div className="p-6">
      <TechStackSelector selected={selected} onChange={setSelected} />
    </div>
  );
}
