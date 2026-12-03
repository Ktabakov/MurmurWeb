import { clsx } from "clsx";
import { CAPTURE, SCREEN_ALT, screenSrc, type ScreenId } from "@/lib/sloomo-art";

/** One capture, filling the phone's screen. */
export function ScreenImage({
  screen,
  sizes,
  eager = false,
  decorative = false,
  className,
}: {
  screen: ScreenId;
  sizes: string;
  eager?: boolean;
  /** True when another image or control in the same phone already says this. */
  decorative?: boolean;
  className?: string;
}) {
  return (
    <img
      src={screenSrc(screen, 880)}
      srcSet={`${screenSrc(screen, 480)} 480w, ${screenSrc(screen, 880)} 880w`}
      sizes={sizes}
      alt={decorative ? "" : SCREEN_ALT[screen]}
      width={CAPTURE.width}
      height={CAPTURE.height}
      loading={eager ? "eager" : "lazy"}
      decoding={eager ? "sync" : "async"}
      className={clsx("block h-auto w-full", className)}
    />
  );
}

/** The store screenshots' phone (thin dark bezel, our own island). Every measure scales with the phone's width. */
export function Phone({
  screen,
  sizes = "(min-width: 1024px) 340px, 70vw",
  eager,
  className,
  children,
}: {
  screen?: ScreenId;
  sizes?: string;
  eager?: boolean;
  className?: string;
  /** Own screen content instead of one capture. */
  children?: React.ReactNode;
}) {
  return (
    <div className={clsx("sl-phone", className)}>
      <div className="sl-phone-body">
        <div className="sl-phone-screen">
          {children ?? (screen && <ScreenImage screen={screen} sizes={sizes} eager={eager} />)}
          <span aria-hidden="true" className="sl-phone-island" />
        </div>
      </div>
    </div>
  );
}
