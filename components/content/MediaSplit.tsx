import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";

type Props = {
  title: string;
  text: string;
  link: { href: string; label: string };
  imageSrc?: string;
  imageAlt?: string;
};

export function MediaSplit({ title, text, link, imageSrc, imageAlt }: Props) {
  return (
    <div className="grid items-center gap-12 max-md:gap-8 lg:grid-cols-[1fr_1.15fr]">
      <div className="order-2 overflow-hidden rounded-[18px] bg-white shadow-[0_12px_40px_rgba(0,0,0,0.28)] lg:order-1">
        <div className="relative flex h-[320px] w-full items-center justify-center p-8 max-md:h-[240px] max-md:p-6">
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={imageAlt ?? "Logo TT Pistoia asd"}
              className="h-full w-full object-contain"
            />
          ) : (
            <ImagePlaceholder
              alt={imageAlt ?? "Foto del club"}
              label="Club members photo"
              fill
            />
          )}
        </div>
      </div>
      <div className="order-1 lg:order-2">
        <SectionHeading variant="white">{title}</SectionHeading>
        <p className="mb-5 text-base leading-[1.7] text-white/90">{text}</p>
        <TextLink href={link.href} onGradient>
          {link.label}
        </TextLink>
      </div>
    </div>
  );
}
