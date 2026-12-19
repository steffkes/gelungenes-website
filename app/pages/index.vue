<script setup>
import { voices } from "~/data/voices";
</script>

<template>
  <section class="section py-6">
    <div class="columns">
      <div class="column is-10 is-offset-1">
        <h1 class="title">Gelungenes</h1>
        <p class="subtitle">Wettkämpfe, die man nicht so schnell vergisst.</p>

        <div class="content">
          <p>
            Gelungenes macht Wettkämpfe für Feuerwehrleute, egal ob Berufs-,
            Frei- oder Werkfeuerwehr, und für die Atemschutzgeräteträger des
            THW. Gelaufen wird meist in voller Ausrüstung, auf Strecken, die
            sonst niemand zu Fuß nimmt: die Skiflugschanze hinauf statt mit dem
            Aufzug, durchs gläserne Treppenhaus eines Hochhauses, auf den
            zweithöchsten Kirchturm der Welt oder eine Rolltreppe hinauf,
            während sie nach unten fährt.
          </p>

          <p>
            Angefangen hat es 2023 mit dem Schanzenlauf Oberstdorf: 472
            Feuerwehrleute aus sechs Ländern auf über 1.000 Stufen. Seitdem
            kamen ein K.-o.-Duell im Treppenhaus, ein Lauf in den
            Sonnenaufgang über München, der Ulmer Münsterturm und ein Berglauf
            durchs Allgäu dazu. Am Start waren bisher Teams aus Deutschland,
            Österreich, der Schweiz, Luxemburg, den Niederlanden, Ungarn und
            Slowenien.
          </p>

          <p>Anspruchsvoll. Ungewöhnlich. Ziemlich gelungen.</p>
        </div>

        <article class="message mt-5">
          <div class="message-body">
            <blockquote>
              <p>
                Deine Wettkämpfe sind <mark>immer was Besonderes</mark> […]
              </p>
            </blockquote>
            <p>— Petra (FF Weingarten)</p>
          </div>
        </article>

      </div>
    </div>
  </section>

  <section class="hero is-warning">
    <div class="hero-body px-0">
      <div class="columns">
        <div class="column is-10 is-offset-1">
          <section class="section">
            <h1 class="title">Was hängen bleibt</h1>
          </section>
        </div>
      </div>
    </div>
  </section>

  <section class="section py-6 voices">
    <div class="columns">
      <div class="column is-10 is-offset-1">
        <div class="columns is-multiline is-variable is-8 press">
          <div
            v-for="voice in voices"
            :key="voice.source"
            class="column is-half"
          >
            <VoiceQuote :voice="voice" />
          </div>
        </div>

        <p class="thanks is-size-5 mb-5">
          Ein großes Dankeschön an alle, die bisher bei uns am Start waren – aus
          <span class="flags">
            <img src="/images/flags/de.svg" alt="Deutschland" title="Deutschland" />
            <img src="/images/flags/fr.svg" alt="Frankreich" title="Frankreich" />
            <img src="/images/flags/it.svg" alt="Italien" title="Italien" />
            <img src="/images/flags/lu.svg" alt="Luxemburg" title="Luxemburg" />
            <img src="/images/flags/nl.svg" alt="Niederlande" title="Niederlande" />
            <img src="/images/flags/at.svg" alt="Österreich" title="Österreich" />
            <img src="/images/flags/pl.svg" alt="Polen" title="Polen" />
            <img src="/images/flags/ch.svg" alt="Schweiz" title="Schweiz" />
            <img src="/images/flags/si.svg" alt="Slowenien" title="Slowenien" />
            <img src="/images/flags/hu.svg" alt="Ungarn" title="Ungarn" />
          </span>
        </p>

        <p class="is-size-7 has-text-grey">
          Über die Wettkämpfe berichteten unter anderem BR24, Brisant, das SWR,
          die Brandwacht, die Tiroler Tageszeitung, L’essentiel, ulm-news und
          das Wochenblatt.
        </p>
      </div>
    </div>
  </section>

  <section class="hero is-success">
    <div class="hero-body px-0">
      <div class="columns">
        <div class="column is-10 is-offset-1">
          <section class="section">
            <h1 class="title has-text-white">Unsere Veranstaltungen</h1>
          </section>
        </div>
      </div>
    </div>
  </section>

  <div id="fire-trail-nesselwang" class="columns row">
    <div
      class="column image is-7"
      style="
        background-image: url(images/fire-trail-nesselwang.jpg);
        background-position-y: 60%;
      "
    >
      &nbsp;
    </div>
    <div class="column is-4">
      <section class="section">
        <h2 class="title">
          <a href="//www.fire-trail-nesselwang.de"
            >Fire Trail <span>Nesselwang</span></a
          >
        </h2>
        <p class="years is-size-6 has-text-grey">seit 2025</p>

        <p>
          Feuerwehrsport raus aus dem Gebäude und rauf auf den Berg: vom
          Explorer Hotel über den Wasserfallweg und durch die Bayernkurve
          hinauf zum Sportheim Böck an der Alpspitze, auf rund 1.500 Metern.
          Mit kompletter Ausrüstung, gegen die Uhr. Die Strecke ist öffentlich
          zugänglich, wer anfeuern will, steht direkt am Weg.
        </p>

        <EventVoices event="fire-trail-nesselwang" />

        <p class="series-link">
          <small
            ><a href="#fire-trail-immenstadt">Auch in Immenstadt →</a></small
          >
        </p>
      </section>
    </div>
  </div>

  <div class="columns row reversed">
    <div
      class="column image is-7"
      style="
        background-image: url(images/muensterturmlauf-ulm.jpg);
        background-position-y: 0%;
        background-position-x: 100%;
      "
    >
      &nbsp;
    </div>
    <div class="column is-4 is-offset-1">
      <section class="section">
        <h2 class="title">
          <a href="//muensterturmlauf-ulm.gelungen.es"
            >Münsterturmlauf <span>Ulm</span></a
          >
        </h2>
        <p class="years is-size-6 has-text-grey">seit 2026</p>

        <p>
          Der zweithöchste Kirchturm der Welt, von innen: 560 Stufen und eine
          Wendeltreppe vom Münsterplatz hinauf zum zweiten Kranz, 102
          Höhenmeter. Gelaufen wird in voller Einsatzmontur mit angeschlossenem
          Atemschutz, Einzelstart alle 30 Sekunden. Bei der ersten Ausgabe 2026
          war der Schnellste nach 4:49 Minuten oben.
        </p>

        <EventVoices event="muensterturmlauf-ulm" />
      </section>
    </div>
  </div>

  <div class="columns row">
    <div
      class="column image is-7"
      style="
        background-image: url(images/munich-sunrise.jpg);
        background-position-y: 10%;
      "
    >
      &nbsp;
    </div>
    <div class="column is-4">
      <section class="section">
        <h2 class="title">
          <a href="//www.munich-sunrise.de">Munich <span>Sunrise</span></a>
        </h2>
        <p class="years is-size-6 has-text-grey">seit 2026</p>

        <article class="message">
          <div class="message-body">
            <blockquote>
              <p>
                Danke es war Mega schön heute! <mark>Genau meine Uhrzeit.</mark>
              </p>
            </blockquote>
            <p>— Jasmin (FF Seukendorf)</p>
          </div>
        </article>

        <p>
          Treppenlauf in den Sonnenaufgang: 32 Stockwerke in den Highlight
          Towers, die Treppenhäuser komplett aus Glas. Gelaufen wird im
          Zweiertrupp und entsprechend früh. Oben wartet München ohne Filter,
          danach Kaffee. 2026 ging der Sieg an ein Team aus Slowenien.
        </p>

        <EventVoices event="munich-sunrise" />
      </section>
    </div>
  </div>

  <div id="eskalation-frankfurt" class="columns row reversed">
    <div
      class="column image is-7"
      style="background-image: url(images/eskalation-frankfurt.jpg)"
    >
      &nbsp;
    </div>
    <div class="column is-4 is-offset-1">
      <section class="section">
        <h2 class="title">
          <a href="//eskalation-frankfurt.de"
            >Eskalation <span>Frankfurt</span></a
          >
        </h2>
        <p class="years is-size-6 has-text-grey">ab 2027</p>

        <article class="message">
          <div class="message-body">
            <blockquote>
              <p>Ja bist du deppert 🙈</p>
            </blockquote>
            <p>— Marcus (FF Taufkirchen/Vils)</p>
          </div>
        </article>

        <p>
          Hochhäuser, Skiflugschanzen, Kirchtürme: alles schon gelaufen. Bei
          Eskalation kommt dir die Treppe entgegen. Gelaufen wird auf der
          langen Rolltreppe im MyZeil, nach oben, während sie nach unten fährt.
          Das gab's in Deutschland noch nie. Die Nullserie im Februar 2027 läuft
          nur auf Einladung, ab 2028 ist die Treppe offen für alle.
          <strong>Rise Against the Machine.</strong>
        </p>

        <p class="series-link">
          <small><a href="#eskalation-essen">Auch in Essen →</a></small>
        </p>
      </section>
    </div>
  </div>

  <section class="hero is-info">
    <div class="hero-body px-0">
      <div class="columns">
        <div class="column is-10 is-offset-1">
          <section class="section">
            <h1 class="title has-text-white">Unsere Ideen</h1>
          </section>
        </div>
      </div>
    </div>
  </section>

  <div id="fire-trail-immenstadt" class="columns row reversed">
    <div
      class="column image is-7"
      style="background-image: url(images/fire-trail-immenstadt.jpg)"
    >
      &nbsp;
    </div>
    <div class="column is-4 is-offset-1">
      <section class="section">
        <h2 class="title">
          <a href="//www.fire-trail-immenstadt.de"
            >Fire Trail <span>Immenstadt</span></a
          >
        </h2>

        <p>
          Die zweite Station des Fire Trail: aus dem Tal durch Tobel und Wald,
          vorbei an Wasserfällen und über Almwiesen hinauf Richtung Mittag. Mit
          Blick über das Illertal bis zu den Allgäuer Alpen, mit kompletter
          Ausrüstung und gegen die Uhr.
        </p>

        <p class="series-link">
          <small
            ><a href="#fire-trail-nesselwang">Auch in Nesselwang →</a></small
          >
        </p>
      </section>
    </div>
  </div>

  <div class="columns row">
    <div
      class="column image is-7"
      style="
        background-image: url(images/one-left-mannheim.jpg);
        background-position-x: 20%;
      "
    >
      &nbsp;
    </div>
    <div class="column is-4">
      <section class="section">
        <h2 class="title">One Left <span>Mannheim</span></h2>

        <p>
          Rauf, rüber, runter: Last One Standing im Victoria-Turm direkt am
          Mannheimer Hauptbahnhof. Zu jeder Runde geht es gemeinsam an den
          Start, und jede Stunde wird die Zeit pro Runde knapper. Wer nicht
          rechtzeitig zurück ist, ist raus. Runde um Runde, bis in die Nacht,
          bis nur noch eine Person steht.
        </p>
      </section>
    </div>
  </div>

  <div id="eskalation-essen" class="columns row reversed">
    <div
      class="column image is-7"
      style="background-image: url(images/eskalation-essen.jpg)"
    >
      &nbsp;
    </div>
    <div class="column is-4 is-offset-1">
      <section class="section">
        <h2 class="title">
          <a href="//eskalation-essen.de">Eskalation <span>Essen</span></a>
        </h2>

        <article class="message">
          <div class="message-body">
            <blockquote>
              <p>Das ist mal ne <mark>wilde Sache</mark> 🦾</p>
            </blockquote>
            <p>— Manuel (BwF Laupheim)</p>
          </div>
        </article>

        <p>
          Die längste freistehende Rolltreppe Deutschlands: 58 Meter lang, 24
          Meter hoch, orange, an der ehemaligen Kohlenwäsche im UNESCO-Welterbe
          Zollverein. Erst läufst du sie im Stillstand. Im Finale fährt sie nach
          unten, und du läufst trotzdem rauf.
        </p>

        <p class="series-link">
          <small><a href="#eskalation-frankfurt">Auch in Frankfurt →</a></small>
        </p>
      </section>
    </div>
  </div>

  <div class="columns row">
    <div
      class="column image is-7"
      style="background-image: url(images/fire-ride.jpg)"
    >
      &nbsp;
    </div>
    <div class="column is-4">
      <section class="section">
        <h2 class="title">Fire & Ride</h2>
        <!--<span class="tag">2027</span>-->

        <p>
          Warum endet der Wettkampf bislang eigentlich immer oben? Bei Fire &
          Ride befinden sich Start und Ziel <strong>unten</strong>, nach dem
          Lauf bergauf musst du also auch noch so schnell wie möglich wieder
          runter.
        </p>
      </section>
    </div>
  </div>

  <section class="hero has-background-grey">
    <div class="hero-body px-0">
      <div class="columns">
        <div class="column is-10 is-offset-1">
          <section class="section">
            <h1 class="title has-text-white">Bisherige Veranstaltungen</h1>
          </section>
        </div>
      </div>
    </div>
  </section>

  <div class="columns row past">
    <div
      class="column image is-7"
      style="
        background-image: url(images/schanzenlauf-oberstdorf.jpg);
        background-position-y: 20%;
        background-position-x: 65%;
      "
    >
      &nbsp;
    </div>
    <div class="column is-4">
      <section class="section">
        <h2 class="title">
          <a href="//www.schanzenlauf-oberstdorf.de"
            >Schanzenlauf <span>Oberstdorf</span></a
          >
        </h2>
        <p class="years is-size-6 has-text-grey">2023</p>

        <article class="message">
          <div class="message-body">
            <blockquote cite="https://www.schanzenlauf-oberstdorf.de">
              <p>
                Ich würde mal vorsichtig behaupten, das war
                <mark>einer der härtesten Treppenläufe</mark>, den die
                (Feuerwehrsport-) Welt zu bieten hat 🙈
              </p>
            </blockquote>
            <p>— Alex (BF Bremen)</p>
          </div>
        </article>

        <p>
          Über 1.000 Stufen, 162 Höhenmeter und 412 Meter Strecke: die
          Heini-Klopfer-Skiflugschanze hinauf. Oben wartet eine Aussicht, die
          man sich erst verdienen muss. Bei der Premiere 2023 liefen 236
          Zweierteams aus sechs Ländern, die Pokale überreichten die
          Skispringer Karl Geiger und Katharina Schmid. Gelungenes hat den
          Schanzenlauf 2023 organisiert, inzwischen richtet ihn die Feuerwehr
          Oberstdorf selbst aus.
        </p>

        <EventVoices event="schanzenlauf-oberstdorf" />
      </section>
    </div>
  </div>

  <div class="columns row reversed past">
    <div
      class="column image is-7"
      style="background-image: url(images/schachmatt-ulm.jpg)"
    >
      &nbsp;
    </div>
    <div class="column is-4 is-offset-1">
      <section class="section">
        <h2 class="title">
          <a href="//www.schachmatt-ulm.de">Schachmatt <span>Ulm</span></a>
        </h2>
        <p class="years is-size-6 has-text-grey">2024 – 2026</p>

        <article class="message">
          <div class="message-body">
            <blockquote cite="https://www.schachmatt-ulm.de">
              <p>Es tut schon weh, aber <mark>ist irgendwie geil</mark>.</p>
            </blockquote>
            <p>— Lukas (BF Ulm)</p>
          </div>
        </article>

        <p>
          Zwei Treppenhäuser nebeneinander, 18 Stockwerke, immer zwei Teams im
          direkten Duell: Wer zuerst oben war, kam weiter, wer verlor, war raus.
          Das Siegerteam hatte nach acht Durchgängen rund 2.400 Stufen in den
          Beinen. Gelaufen wurde im Zweierteam, in kompletter Einsatzkleidung
          mit Atemschutzgerät. Am Start waren über 100 Teams.
        </p>

        <EventVoices event="schachmatt-ulm" />
      </section>
    </div>
  </div>

  <section class="hero is-dark">
    <div class="hero-body px-0">
      <div class="columns">
        <div class="column is-10 is-offset-1">
          <section class="section">
            <h1 class="title has-text-white">Wer dahinter steckt</h1>
          </section>
        </div>
      </div>
    </div>
  </section>

  <section class="section py-6 about">
    <div class="columns">
      <div class="column is-10 is-offset-1">
        <h2 class="title">Stefan <span>Matheis</span></h2>

        <article class="message">
          <div class="message-body">
            <blockquote>
              <p>
                War eine <mark>echt coole Geschichte</mark> mit einer neuen
                Unbekannten ;-)
              </p>
            </blockquote>
            <p>— Armin (Feuerwehr Rednitzhembach) über Schachmatt Ulm</p>
          </div>
        </article>

        <p>
          Hinter Gelungenes steckt Stefan Matheis, selbst Feuerwehrmann, seit
          2020 in voller Montur bei Wettkämpfen am Start und seit 2023 selbst
          Initiator und Organisator.
        </p>

        <p class="mt-4">
          Kein Konzept von der Stange: Jeder Wettkampf richtet sich nach dem Ort
          und dem, was er hergibt. So werden zwei Treppenhäuser zum K.-o.-Duell
          und eine Rolltreppe zum Gegner. Sein Motto dabei: „Bevor ich Nein
          sage, probiere ich es einfach mal aus.“
        </p>

        <article class="message mt-4">
          <div class="message-body">
            <blockquote>
              <p>
                Cool, du hast aber auch <mark>immer verrückte Ideen.</mark> 👍🏻
              </p>
            </blockquote>
            <p>— Kai (Kreisfeuerwehr Northeim)</p>
          </div>
        </article>

        <p class="mt-4">
          Ein Dank von ganzem Herzen geht an die, mit denen Stefan jede neue
          Idee zuerst ausprobieren darf. Ihre Antwort ist „Ja“, noch bevor sie
          fragen „Wann und wo?“: <strong>Claudio</strong>, <strong>Damian</strong>, <strong>Flo</strong>, <strong>Jasmin</strong>, <strong>Karsten</strong>, <strong>Petra</strong>, <strong>Steve</strong> und <strong>Tobi</strong>. Alle sind wichtig, jede und jeder mit
          dem, was sie oder er beiträgt. Das gilt natürlich genauso für alle,
          die hier nicht namentlich stehen – es sind schlichtweg zu viele.
        </p>

        <div class="columns is-mobile kontakt-block mt-5">
          <div class="column is-4-mobile is-2-tablet">
            <img src="/images/stefan.jpg" alt="Bild Stefan Matheis" />
          </div>
          <div class="column">
            <p>Fragen, Ideen oder ein Ort, der nach einem Wettkampf aussieht?</p>
            <p class="mt-4">
              <strong>Stefan Matheis</strong><br />
              <a href="mailto:stefan@gelungen.es" class="kontakt"
                ><span>✉️</span
                ><span
                  ><span class="nowrap">stefan@</span><wbr /><span
                    class="nowrap"
                    >gelungen.es</span
                  ></span
                ></a
              ><br />
              <a href="tel:004916097048114" class="kontakt"
                ><span>📞</span><span>+49 160 970 48 114</span></a
              >
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section py-6">
    <div class="columns">
      <div class="column is-10 is-offset-1">
        <div class="content">
          <p>Das war erst der Anfang.</p>

          <p><mark class="special">Mal sehen, was als Nächstes kommt.</mark></p>
        </div>
      </div>
    </div>
  </section>
</template>
