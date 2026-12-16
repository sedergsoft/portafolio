import { useState } from "react";
import { Send, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useLang } from "@/hooks/use-lang";
import { t, WHATSAPP, type Lang } from "@/lib/i18n";

type Values = {
  name: string;
  contact: string;
  type: string;
  message: string;
  consent: boolean;
};

type Errors = Partial<Record<keyof Values, string>>;

const INTRO: Record<Lang, string> = {
  es: "Hola SedergSoft, quiero cotizar un sitio web.",
  en: "Hi SedergSoft, I'd like a quote for a website.",
  ru: "Здравствуйте, SedergSoft! Хочу рассчитать стоимость сайта.",
};

const FROM: Record<Lang, string> = {
  es: "Enviado desde el portafolio web.",
  en: "Sent from the website.",
  ru: "Отправлено с сайта.",
};

export default function ContactForm() {
  const lang = useLang();
  const [values, setValues] = useState<Values>({
    name: "",
    contact: "",
    type: "",
    message: "",
    consent: false,
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");
  const [isError, setIsError] = useState(false);

  function update<K extends keyof Values>(key: K, value: Values[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Errors = {};

    if (values.name.trim().length < 2) {
      next.name = t("ct.errName", lang, "Escriba su nombre para saber con quién hablo.");
    }
    if (values.contact.trim().length < 5) {
      next.contact = t("ct.errContact", lang, "Deje un WhatsApp o un email donde pueda responderle.");
    }
    if (values.message.trim().length < 10) {
      next.message = t("ct.errMsg", lang, "Cuénteme un poco más: al menos una frase sobre su proyecto.");
    }
    if (!values.consent) {
      next.consent = t("ct.errConsent", lang, "Necesito su consentimiento para responderle.");
    }

    setErrors(next);

    if (Object.keys(next).length > 0) {
      setIsError(true);
      setStatus(t("ct.errForm", lang, "Revise los campos marcados antes de enviar."));
      return;
    }

    const typeLabel =
      values.type || t("ct.type0", lang, "Seleccione una opción");
    const text = [
      INTRO[lang] ?? INTRO.es,
      "",
      `${t("ct.name", lang, "Nombre")}: ${values.name.trim()}`,
      `${t("ct.contact", lang, "WhatsApp o email")}: ${values.contact.trim()}`,
      `${t("ct.type", lang, "Qué necesita")}: ${typeLabel}`,
      `${t("ct.msg", lang, "Cuénteme brevemente")}: ${values.message.trim()}`,
      "",
      FROM[lang] ?? FROM.es,
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
    setIsError(false);
    setStatus(
      t(
        "ct.opening",
        lang,
        "Abriendo WhatsApp con su mensaje… Si no se abre, escríbame directamente al +7 985 509-12-19.",
      ),
    );

    const opened = window.open(url, "_blank", "noopener");
    if (!opened) window.location.href = url;
  }

  const types = [
    { value: "", key: "ct.type0", fallback: "Seleccione una opción" },
    { value: "landing", key: "ct.type1", fallback: "Landing page" },
    { value: "corporate", key: "ct.type2", fallback: "Sitio corporativo" },
    { value: "shop", key: "ct.type3", fallback: "Catálogo / tienda" },
    { value: "redesign", key: "ct.type4", fallback: "Rediseño" },
    { value: "other", key: "ct.type5", fallback: "Otro / no estoy seguro" },
  ];

  const fieldError = (key: keyof Values) =>
    errors[key] ? (
      <p className="text-[12px] font-medium text-destructive" role="alert">
        {errors[key]}
      </p>
    ) : null;

  return (
    <div className="form-card" id="form-card">
      <div className="flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary-soft text-secondary-dark">
          <ShieldCheck className="size-5" aria-hidden="true" />
        </span>
        <div>
          <h3>{t("ct.formTitle", lang, "Cuénteme qué necesita")}</h3>
          <p>{t("ct.formSub", lang, "Complete los campos y el mensaje se abrirá en WhatsApp, listo para enviar.")}</p>
        </div>
      </div>

      <form className="mt-5 grid gap-4" onSubmit={handleSubmit} noValidate>
        <div className="grid gap-1.5">
          <Label htmlFor="nombre">
            {t("ct.name", lang, "Nombre")} <span className="text-primary">*</span>
          </Label>
          <Input
            id="nombre"
            name="nombre"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            autoComplete="name"
            placeholder={t("ct.namePh", lang, "Ej.: Ana Pérez")}
            aria-invalid={Boolean(errors.name)}
          />
          {fieldError("name")}
        </div>

        <div className="grid gap-1.5">
          <Label htmlFor="contacto-cliente">
            {t("ct.contact", lang, "WhatsApp o email")} <span className="text-primary">*</span>
          </Label>
          <Input
            id="contacto-cliente"
            name="contacto"
            value={values.contact}
            onChange={(event) => update("contact", event.target.value)}
            autoComplete="email"
            placeholder={t("ct.contactPh", lang, "Ej.: +7 985 509-12-19 o ana@correo.com")}
            aria-invalid={Boolean(errors.contact)}
          />
          {fieldError("contact")}
        </div>

        <div className="grid gap-1.5">
          <Label htmlFor="tipo">{t("ct.type", lang, "Qué necesita")}</Label>
          <select
            id="tipo"
            name="tipo"
            value={values.type}
            onChange={(event) => update("type", event.target.value)}
            className="h-11 w-full rounded-xl border border-input bg-background px-3 text-sm text-foreground shadow-xs outline-none transition-colors focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/30"
          >
            {types.map((item) => (
              <option key={item.key} value={item.value}>
                {t(item.key, lang, item.fallback)}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-1.5">
          <Label htmlFor="mensaje">
            {t("ct.msg", lang, "Cuénteme brevemente")} <span className="text-primary">*</span>
          </Label>
          <Textarea
            id="mensaje"
            name="mensaje"
            rows={4}
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            placeholder={t("ct.msgPh", lang, "Qué hace su negocio, qué necesita y para cuándo lo necesita.")}
            aria-invalid={Boolean(errors.message)}
          />
          {fieldError("message")}
        </div>

        <div className="grid gap-1.5">
          <Label
            htmlFor="consent"
            className="items-start gap-2.5 rounded-xl border border-border bg-muted/40 p-3 font-normal"
          >
            <Checkbox
              id="consent"
              checked={values.consent}
              onCheckedChange={(checked) => update("consent", checked === true)}
              className="mt-0.5"
              aria-invalid={Boolean(errors.consent)}
            />
            <span className="text-[12px] leading-relaxed text-muted-foreground">
              {t("ct.consent", lang, "Acepto que SedergSoft use estos datos para responder a mi consulta.")}{" "}
              <a
                href="privacidad/"
                className="font-semibold text-primary underline underline-offset-2 hover:text-primary-dark"
              >
                {t("ct.privacy", lang, "Política de privacidad")}
              </a>
              .
            </span>
          </Label>
          {fieldError("consent")}
        </div>

        <Button type="submit" size="lg" className="w-full">
          {t("ct.submit", lang, "Enviar por WhatsApp")}
          <Send className="size-4" aria-hidden="true" />
        </Button>

        <p
          role="status"
          className={`min-h-5 text-center text-[12px] font-medium ${
            isError ? "text-destructive" : "text-secondary-dark"
          }`}
        >
          {status}
        </p>
      </form>
    </div>
  );
}
