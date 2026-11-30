import Lanyard from '@/components/Lanyard';

export default function Home() {
  return (
    <main className="page-shell">
      <Lanyard
        frontImage="/id-front.png"
        backImage="/id-back.png"
        cardColor="#ffffff"
        strapColor="#111111"
        finish="glossy"
        orientation="portrait"
        size={0.56}
        strapLength={0.38}
        interactive
        intro
        style={{ width: '100vw', height: '100vh' }}
      />
    </main>
  );
}
