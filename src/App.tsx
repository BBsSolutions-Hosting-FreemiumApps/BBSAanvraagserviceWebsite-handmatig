import { FormEvent, useEffect, useMemo, useState } from "react";

const presets = [
  ["Hovenier", 20, 10, 1800, 60],
  ["Aannemer", 10, 10, 5000, 75],
  ["Kapper", 100, 5, 40, 50],
] as const;

const euro = new Intl.NumberFormat("nl-NL", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

export default function App() {
  const [active, setActive] = useState("Hovenier");
  const [values, setValues] = useState([20, 10, 1800, 60, 47.5, 0]);
  const [error, setError] = useState("");
  const [result, setResult] = useState<null | {
    number: number;
    help: string;
    start: string;
    callback: boolean;
  }>(null);

  useEffect(() => {
    document.title = "BB&S Aanvraagservice";
    let description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.append(description);
    }
    description.content =
      "Nooit meer een aanvraag gemist. Aanvragen via site, mail en telefoon op één plek, met binnen een uur een antwoord.";
  }, []);

  const calculation = useMemo(() => {
    const [applications, conversion, jobValue, costs, plan, ai] = values;
    const rate = conversion / 100;
    const profitPerJob = jobValue * (1 - costs / 100);
    const jobs = applications * rate;
    const monthlyCosts = plan + ai;
    return {
      jobs,
      profitPerJob,
      total: jobs * profitPerJob - monthlyCosts,
      breakEven: rate * profitPerJob > 0 ? Math.ceil(monthlyCosts / (rate * profitPerJob)) : null,
    };
  }, [values]);

  function update(index: number, value: number) {
    setValues((current) => current.map((item, i) => (i === index ? value : item)));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const contact = String(data.get("contact") ?? "").trim();
    if (data.get("website")) return;
    if (
      !String(data.get("naam") ?? "").trim() ||
      !(contact.includes("@") || contact.replace(/\D/g, "").length >= 8)
    ) {
      setError("Vul je naam en een e-mailadres of telefoonnummer in, dan kunnen we je bereiken.");
      setResult(null);
      return;
    }
    setError("");
    setResult({
      number: 1043 + Math.floor(Math.random() * 50),
      help: String(data.get("hulp")),
      start: String(data.get("start")),
      callback: data.get("terugbellen") === "on",
    });
    setTimeout(
      () =>
        document.getElementById("form-result")?.scrollIntoView({
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
          block: "nearest",
        }),
      0,
    );
  }

  return (
    <>
      <div className="note">Dit is een voorbeeldpagina. Formulieren versturen nog niets.</div>
      <div className="wrapper">
        <header>
          <a className="logo" href="#" aria-label="BB&S Aanvraagservice, naar boven">
            BB&amp;S<span>Aanvraagservice</span>
          </a>
          <nav aria-label="Hoofdnavigatie">
            <a href="#hoe">Hoe het werkt</a>
            <a href="#rekenen">Rekenen</a>
            <a href="#prijzen">Prijzen</a>
            <a href="#intake">Aanvraag doen</a>
          </nav>
        </header>
        <main className="hero">
          <div>
            <h1>Nooit meer een aanvraag gemist.</h1>
            <p className="lead">
              Aanvragen via je site, je mail of je telefoon komen op één plek binnen. Jij krijgt
              meteen een seintje en stuurt met één tik een antwoord. Ook als je op de steiger staat.
            </p>
            <div className="buttons">
              <a className="button primary" href="#rekenen">
                Reken uit wat het oplevert
              </a>
              <a className="button secondary" href="#intake">
                Probeer de klus-intake
              </a>
            </div>
          </div>
          <div className="receipt" aria-label="Voorbeeld van een klusbon">
            <h3>
              <span>Klusbon</span>
              <span>#1042</span>
            </h3>
            {[
              ["Binnen via", "formulier op de site"],
              ["Klus", "nieuwe tuin aanleggen"],
              ["Plaats", "Venlo"],
              ["Wil starten", "deze maand"],
              ["Foto's", "2 via WhatsApp"],
            ].map(([label, text]) => (
              <div className="receipt-field" key={label}>
                <b>{label}</b>
                <i>{text}</i>
              </div>
            ))}
            <div className="stamp">Beantwoord in 14 min</div>
          </div>
        </main>
      </div>

      <section id="hoe">
        <div className="wrapper">
          <h2>Zo werkt het</h2>
          <p>Je hoeft niets nieuws te leren. Wij koppelen wat je al gebruikt.</p>
          <ol className="route">
            <li>
              <strong>Er komt een aanvraag binnen</strong>
              Via het formulier op je site, per mail, of als terugbelverzoek in plaats van je
              voicemail.
            </li>
            <li>
              <strong>Jij krijgt een seintje</strong>
              Per mail of Telegram, binnen een paar seconden. Zonder namen of nummers erin, met een
              link naar de aanvraag.
            </li>
            <li>
              <strong>Eén tik en je antwoord staat klaar</strong>
              Een vooraf ingevuld bericht aan de aanvrager, bijvoorbeeld met de vraag om twee
              foto&apos;s.
            </li>
            <li>
              <strong>Je ziet wat het oplevert</strong>
              Hoeveel aanvragen er binnenkwamen, hoe snel je reageerde en welke een klus werden.
            </li>
          </ol>
        </div>
      </section>

      <section>
        <div className="wrapper">
          <h2>Voor wie</h2>
          <div className="two">
            <div>
              <h3>Drukke vakmensen</h3>
              <p>Hoveniers, aannemers en andere bedrijven met veel werk en weinig handen.</p>
              <ul>
                <li>Klus-intake: elke aanvraag compleet, met startdatum en plaats</li>
                <li>Terugbeldienst: geen gemiste oproepen meer</li>
                <li>Snelle antwoorden, ook tussen twee klussen door</li>
              </ul>
            </div>
            <div>
              <h3>Kleine zaken</h3>
              <p>Kappers en andere ondernemers die klanten uit de buurt willen trekken.</p>
              <ul>
                <li>Je website klaar voor aanvragen en reserveringen</li>
                <li>Mail die vanzelf goed loopt</li>
                <li>Campagnes die mensen naar je aanvraagformulier brengen</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrapper">
          <h2>Zo werkt de campagne</h2>
          <p>
            Om de één à twee dagen plaatsen we een bericht dat mensen naar je aanvraagformulier
            leidt. Jij levert echte foto&apos;s van je werk aan, wij doen de rest. Van elk bericht
            meten we hoeveel mensen het zagen, doorklikten en een aanvraag deden.
          </p>
          <ul className="bars" aria-label="Voorbeeld van een meting per bericht">
            <li>
              Gezien
              <span style={{ width: "100%" }} />
            </li>
            <li>
              Doorgeklikt naar je site
              <span style={{ width: "38%" }} />
            </li>
            <li>
              Aanvraag gedaan
              <span style={{ width: "9%" }} />
            </li>
          </ul>
          <p className="fine">Voorbeeld van de meting, geen echte cijfers.</p>
        </div>
      </section>

      <section id="rekenen">
        <div className="wrapper">
          <h2>Levert het je iets op?</h2>
          <p>Vul je eigen getallen in. Kies eerst een voorbeeld en pas het daarna aan.</p>
          <div className="calculator">
            <div>
              <div className="presets" role="group" aria-label="Voorbeeld kiezen">
                {presets.map(([label, a, c, value, costs]) => (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={active === label}
                    onClick={() => {
                      setActive(label);
                      setValues((current) => [a, c, value, costs, current[4], current[5]]);
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
              {[
                ["Aanvragen per maand", 0, 0, undefined],
                ["Deel dat klant wordt (%)", 1, 0, 100],
                ["Waarde van één klus (€)", 2, 0, undefined],
                ["Extra kosten per klus, zoals materiaal en uren (%)", 3, 0, 100],
              ].map(([label, index, min, max]) => (
                <label key={String(label)}>
                  {label}
                  <input
                    type="number"
                    min={Number(min)}
                    max={max === undefined ? undefined : Number(max)}
                    step={index === 1 ? 0.5 : undefined}
                    value={values[Number(index)]}
                    onChange={(event) => update(Number(index), Number(event.target.value))}
                  />
                </label>
              ))}
              <label>
                Plan
                <select value={values[4]} onChange={(e) => update(4, Number(e.target.value))}>
                  <option value="17.5">Middenplan, €17,50 per maand</option>
                  <option value="47.5">Volle plan, €47,50 per maand</option>
                </select>
              </label>
              <label>
                AI-abonnement per maand (€)
                <input
                  type="number"
                  min="0"
                  value={values[5]}
                  onChange={(e) => update(5, Number(e.target.value))}
                />
              </label>
            </div>
            <div className="output" aria-live="polite">
              <small>Wat er per maand overblijft na extra kosten en BB&amp;S</small>
              <div className={`big ${calculation.total < 0 ? "negative" : ""}`}>
                {euro.format(calculation.total)}
              </div>
              <p>
                Gemiddeld {calculation.jobs.toLocaleString("nl-NL", { maximumFractionDigits: 1 })}{" "}
                klussen per maand, met {euro.format(calculation.profitPerJob)} over per klus.
              </p>
              <p>
                {calculation.breakEven
                  ? `Vanaf ${calculation.breakEven} aanvragen per maand speel je quitte. Daaronder levert het je niets op.`
                  : "Met deze getallen blijft er per klus niets over."}
              </p>
              <p className="fine">
                Dit is een rekenvoorbeeld, geen belofte. Wij verbeteren je opvolging. Extra omzet
                garanderen we niet.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="prijzen">
        <div className="wrapper">
          <h2>Prijzen</h2>
          <div className="rates">
            {[
              ["Proefperiode, de eerste 3 maanden", "€7,50 per maand"],
              ["Middenplan", "€17,50 per maand"],
              ["Volle plan", "€47,50 per maand"],
              ["Campagne voor een klein bedrijf", "€37,50 of €47,50"],
              ["Campagne voor een groter mkb-bedrijf", "€57,50 tot €77,50"],
            ].map(([name, price]) => (
              <div className="rate" key={name}>
                <span>{name}</span>
                <span className="dots" />
                <b>{price}</b>
              </div>
            ))}
          </div>
          <p className="fine">
            Prijzen exclusief btw en exclusief AI-abonnement. Campagnes betaal je eenmalig, ze lopen
            30 tot 90 dagen. Na de proef kies je zelf: stoppen, middenplan of volle plan. Kies je
            niets, dan stopt de dienst. Maandelijks opzegbaar. Stop je, dan krijg je al je gegevens
            als export en wissen we ze binnen 30 dagen.
          </p>
        </div>
      </section>

      <section id="intake">
        <div className="wrapper">
          <h2>Probeer de klus-intake</h2>
          <p>
            Zo ziet een aanvraag eruit voor jouw klanten. Vul hem in en zie welk seintje de
            ondernemer krijgt.
          </p>
          <form className="form" onSubmit={submit} noValidate>
            <label>
              Je naam
              <input name="naam" autoComplete="name" />
            </label>
            <label>
              E-mail of telefoonnummer
              <input name="contact" autoComplete="email" />
            </label>
            <label>
              Wat voor bedrijf heb je?
              <select name="soort">
                <option>Hovenier</option>
                <option>Aannemer of klusbedrijf</option>
                <option>Kapper of salon</option>
                <option>Ander bedrijf</option>
              </select>
            </label>
            <label>
              Waar wil je hulp bij?
              <select name="hulp">
                <option>Aanvragen opvangen en snel beantwoorden</option>
                <option>Terugbeldienst in plaats van voicemail</option>
                <option>Een campagne</option>
                <option>Website klaar voor aanvragen</option>
              </select>
            </label>
            <span className="field-label" id="start-label">
              Wanneer wil je starten?
            </span>
            <div className="radio" role="radiogroup" aria-labelledby="start-label">
              <label>
                <input type="radio" name="start" value="nu" defaultChecked />
                Nu
              </label>
              <label>
                <input type="radio" name="start" value="later deze maand" />
                Later deze maand
              </label>
              <label>
                <input type="radio" name="start" value="later" />
                Later
              </label>
            </div>
            <label>
              Je vraag <small>(niet verplicht, deel geen medische gegevens)</small>
              <textarea name="bericht" rows={3} />
            </label>
            <label className="honeypot" aria-hidden="true">
              Website
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
            <label className="check">
              <input type="checkbox" name="terugbellen" />
              Bel me liever terug
            </label>
            <p className="error" role="alert">
              {error}
            </p>
            <button className="button primary" type="submit">
              {result ? "Aanvraag verstuurd" : "Aanvraag versturen"}
            </button>
            {result && (
              <div id="form-result">
                <div className="notification">
                  <small>Seintje aan de ondernemer</small>
                  <p>
                    <strong>Nieuwe aanvraag #{result.number}</strong>
                    <br />
                    {result.help}. Wil starten: {result.start}
                    {result.callback ? ". Wil teruggebeld worden." : "."}
                  </p>
                  <div className="chips" aria-hidden="true">
                    <span>Antwoord sturen</span>
                    <span>Later</span>
                  </div>
                </div>
                <p className="fine">
                  Dit is een voorbeeld, er is niets verstuurd. In het echte systeem staan naam en
                  nummer niet in het seintje, maar achter de link.
                </p>
              </div>
            )}
          </form>
        </div>
      </section>

      <footer>
        <div className="wrapper">
          <p className="fine">
            BB&amp;S Solutions, bbss.to. Voorbeeldpagina van de BB&amp;S Aanvraagservice.
            Bedrijfsgegevens volgen op de definitieve site.
          </p>
        </div>
      </footer>
    </>
  );
}
