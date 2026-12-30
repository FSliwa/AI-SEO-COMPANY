import TabeleArtykulu from '@/components/TabeleArtykulu';

export default function BlogLayout({ children }) {
  return (
    <>
      {children}
      <TabeleArtykulu />
    </>
  );
}
