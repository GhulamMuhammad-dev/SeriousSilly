import { Scene } from "@/components/scenes/Scene";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Play } from "@/components/ui/Play";

type ClosingCallProps = {
  title: string;
  body: string;
  action?: string;
  href?: string;
};

/** Ends every page one step from the contact form. Uses the kit's wallpaper layout. */
export function ClosingCall({
  title,
  body,
  action = "Start a project",
  href = "/contact",
}: ClosingCallProps) {
  return (
    <section data-field="ink" className="closing-rings relative overflow-clip">
      <Play className="relative">
        <div className="pointer-events-none absolute -right-[38%] -bottom-28 w-[95%] max-w-[24rem] sm:-right-[8%] sm:-bottom-24 sm:max-w-none sm:w-[48%] lg:-right-[6%] lg:-bottom-[12%] lg:w-[46%]">
          <Scene name="rings" className="w-full" />
        </div>
        <div className="wrap relative pt-20 pb-64 sm:pb-28 lg:py-40">
          <h2 className="type-display max-w-[13ch]">{title}</h2>
          <p className="mt-6 max-w-[34ch]">{body}</p>
          <ButtonLink href={href} className="mt-9">
            {action}
          </ButtonLink>
        </div>
      </Play>
    </section>
  );
}
