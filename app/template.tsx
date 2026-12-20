/** Keep route content in a server component boundary. A transform/opacity
 * entrance wrapper breaks the fixed immersive canvas and delays the hero LCP. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="pagefx">{children}</div>;
}
