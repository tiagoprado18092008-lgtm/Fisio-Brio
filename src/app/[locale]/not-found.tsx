import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  const t = useTranslations("page");
  return (
    <div className="bg-shell">
      <div className="frame py-24 md:py-32">
        <p className="font-display text-[clamp(6rem,20vw,10rem)] leading-none font-light tracking-[-0.05em] text-cyan-deep">404</p>
        <h1 className="mt-4 max-w-xl text-head">{t("notFound")}</h1>
        <div className="mt-8">
          <Button href="/" variant="cyan" size="lg">
            {t("home")}
          </Button>
        </div>
      </div>
    </div>
  );
}
