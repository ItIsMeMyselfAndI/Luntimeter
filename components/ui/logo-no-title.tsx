import { cn } from "@/lib/utils";
import Image from "next/image";

export const LogoNoTitle = ({ className }: { className?: string }) => {
  return (
    <div className={cn("flex items-center space-x-2", className)}>
      {/* Change this div to be fully rounded */}
      <div className="rounded-lg overflow-hidden">
        <Image
          src="/logo.svg"
          alt="VerdePM Logo"
          width={60}
          height={60}
          className="w-8 h-8 object-contain"
        />
      </div>
    </div>
  );
};
