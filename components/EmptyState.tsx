import { Scene } from "@/components/scenes/Scene";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function EmptyState({ title, body, action }: { title: string; body: string; action: string }) {
  return (
    <div className="wrap pb-20 lg:pb-32">
      <div data-field="lilac" className="flex flex-col items-start gap-8 p-6 sm:flex-row sm:items-center sm:p-10">
        <Scene name="spring" className="w-36 shrink-0" />
        <div>
          <h2 className="type-h1">{title}</h2>
          <p className="mt-3 max-w-[46ch]">{body}</p>
          <ButtonLink href="/contact" className="mt-6">
            {action}
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
