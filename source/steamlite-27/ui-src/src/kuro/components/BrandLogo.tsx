export function BrandLogo({ className = "w-8 h-8" }: { className?: string }) {
 return <img src="/icon.png" className={className + " rounded-full"} alt="Haze" />;
}
