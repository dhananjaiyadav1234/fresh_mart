export default function MarqueeBanner() {
  const items = [
    '🍎 Apples ₹40/kg',
    '🥦 Broccoli ₹80/kg',
    '🥛 Fresh Milk ₹28/L',
    '🍗 Chicken ₹220/kg',
    '🥚 Eggs ₹72/doz',
    '🍅 Tomatoes ₹35/kg',
    '🧀 Cheese ₹180/200g',
    '🍌 Bananas ₹29/dozen',
    '🥭 Alphonso Mangoes ₹299/kg',
    '🌾 Basmati Rice ₹420/5kg',
    '🧃 Tropicana OJ ₹99/L',
    '🥣 Greek Yogurt ₹85/400g',
  ];

  const text = items.join('   •   ') + '   •   ';

  return (
    <div
      className="w-full py-3 overflow-hidden group"
      style={{ backgroundColor: 'var(--color-brand-yellow)' }}
    >
      <div className="flex whitespace-nowrap animate-marquee group-hover:[animation-play-state:paused]">
        {/* Clone twice for seamless loop */}
        <span className="inline-block" style={{ color: '#3b2a1a' }}>
          {text + text}
        </span>
        <span className="inline-block" style={{ color: '#3b2a1a' }}>
          {text + text}
        </span>
      </div>
    </div>
  );
}
