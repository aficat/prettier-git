import { useState } from 'react';
import SocialLinks, { type SocialLinksData } from '../SocialLinks';

export default function SocialLinksExample() {
  const [links, setLinks] = useState<SocialLinksData>({
    linkedin: 'johndoe',
    twitter: '@johndoe',
    portfolio: 'https://johndoe.com',
    behance: 'johndoe',
    dribbble: 'johndoe'
  });
  
  return (
    <div className="p-6">
      <SocialLinks links={links} onChange={setLinks} />
    </div>
  );
}
