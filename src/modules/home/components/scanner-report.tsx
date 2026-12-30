import type { CSSProperties } from "react";
import { problemContent } from "../home.content";
import { cardSteps } from "./attack-surface-card.steps";
import { CountUp } from "./count-up";

const { report } = problemContent;

/** The design's text size. Every length is a multiple of it. */
const TEXT = 10.283;
const em = (pixels: number) => `${pixels / TEXT}em`;

/** Rows are 40px apart. The exploitable one takes the eighth place. */
const HIDDEN_PLACE = 7;

/** Phones show less of the report. It sits higher there, below the slide marks. */
type View = {
  height: number;
  top: number;
  phoneTop: number;
  phoneHeight?: number;
};

function getView(step: number): View {
  if (step >= cardSteps.flood) return { height: 646, top: 44, phoneTop: 58 };
  if (step >= cardSteps.faster)
    return { height: 326, top: 149, phoneTop: 58, phoneHeight: 311 };
  return { height: 166, top: 229, phoneTop: 117 };
}

function getRowDelay(index: number) {
  if (index < 2) return 600 + index * 600;
  if (index < 6) return 150 + (index - 2) * 130;
  return 100 + (index - 6) * 60;
}

function getRowStep(index: number) {
  if (index < 2) return cardSteps.report;
  return index < 6 ? cardSteps.faster : cardSteps.flood;
}

/** The step at which a row lights up as a new maybe, for the first three. */
const litSteps = [cardSteps.report, cardSteps.faster, cardSteps.flood];

type RowProps = {
  row: (typeof report.rows)[number];
  index: number;
  step: number;
};

function Row({ row, index, step }: RowProps) {
  const isShown = step >= getRowStep(index);
  const isLit = step >= (litSteps[index] ?? Infinity);
  const isTaken = index === HIDDEN_PLACE && step >= cardSteps.exploitable;
  const strike = `line-through transition-[color,text-decoration-color] duration-500 ${isLit ? "decoration-transparent" : ""}`;

  return (
    <div
      className={`absolute flex items-center whitespace-nowrap transition-[opacity,translate] duration-400 ease-out ${isShown && !isTaken ? "" : "opacity-0"} ${isShown ? "" : "translate-y-[0.8em]"}`}
      style={{
        top: em(41.14 + index * 40),
        left: em(12.14),
        right: em(12),
        height: em(40),
        gap: em(12),
        transitionDelay:
          isShown && !isTaken ? `${getRowDelay(index)}ms` : undefined,
      }}
    >
      <span
        className={`absolute inset-0 bg-[#c0752f]/7 transition-opacity duration-500 ${isLit ? "" : "opacity-0"}`}
      />
      <Chip
        className={`border-dashed text-[#c0752f] transition-colors duration-500 ${isLit ? "border-[#c0752f] bg-[#c0752f]/12" : "border-[#c0752f]/60"}`}
      />
      <span
        className={`${strike} ${isLit ? "text-white/90" : "text-white/45"}`}
      >
        {row.id}
      </span>
      <span
        className={`max-md:hidden ${strike} ${isLit ? "text-white/75" : "text-white/35"}`}
      >
        {row.host}
      </span>
      <span
        className={`ml-auto transition-colors duration-500 ${isLit ? "text-white/70" : "text-white/35"}`}
      >
        {row.severity}
      </span>
      <span
        className="text-white/30 normal-case md:ml-(--verdict-gap)"
        style={{ "--verdict-gap": em(65) } as CSSProperties}
      >
        {report.verdict}
      </span>
    </div>
  );
}

function Chip({ className }: { className: string }) {
  return (
    <span
      className={`relative border ${className}`}
      style={{ padding: `${em(2.57)} ${em(5.14)}` }}
    >
      {report.chip}
    </span>
  );
}

/** The one finding that matters, pulled out of the pile. */
function ExploitableRow({ step }: { step: number }) {
  const { exploitable } = report;
  const isShown = step >= cardSteps.exploitable;

  return (
    <div
      className={`absolute top-(--phone-top) left-[1%] w-[98%] bg-[url(/images/home/exploitable-frame-1998.webp)] bg-size-[100%_100%] transition-[opacity,translate] duration-900 ease-glide md:top-(--top) md:left-(--left) md:w-(--width) ${isShown ? "delay-200" : "opacity-0 md:translate-x-(--from)"}`}
      style={
        {
          "--top": em(363),
          "--phone-top": em(299),
          height: em(43),
          "--left": em(177),
          "--width": em(666),
          "--from": em(82),
        } as CSSProperties
      }
    >
      <div
        className="absolute flex items-center border border-[#e5484d]/28 bg-[#180001] whitespace-nowrap shadow-[inset_-0.17em_-0.17em_0.53em_#f6353559,inset_0.17em_0.17em_0.44em_#b5373740]"
        style={{
          top: em(2.52),
          left: em(3.52),
          width: `calc(100% - ${em(10)})`,
          height: em(34.9),
          paddingLeft: em(6),
          paddingRight: em(35),
          gap: em(12),
        }}
      >
        <Chip className="border-[#e5484d] text-[#ff8a8d]" />
        <span className="text-white">{exploitable.id}</span>
        <span className="text-white/85 max-md:hidden">{exploitable.host}</span>
        <span className="ml-auto text-white/85">{exploitable.severity}</span>
        <span
          className="text-[#ff8a8d] md:ml-(--gap)"
          style={{ "--gap": em(45) } as CSSProperties}
        >
          {exploitable.verdict}
        </span>
      </div>
    </div>
  );
}

function FooterText({
  isShown,
  className,
  children,
}: {
  isShown: boolean;
  className: string;
  children: string;
}) {
  return (
    <span
      className={`absolute bottom-0 transition-opacity duration-400 ${isShown ? "" : "opacity-0"} ${className}`}
    >
      {children}
    </span>
  );
}

type ScannerReportProps = { step: number };

/** Frames 3a, 3b and 3c of the storyboard: findings pile up. */
export function ScannerReport({ step }: ScannerReportProps) {
  const isShown = step >= cardSteps.report;
  const { height, top, phoneTop, phoneHeight = height } = getView(step);
  const isFast = step >= cardSteps.faster;
  const count = report.counts[Math.max(0, step - cardSteps.report)];
  const sheet = "absolute border border-white/10 max-md:hidden";

  return (
    <div
      className={`absolute inset-0 font-paper text-[length:calc(var(--unit)*10.283)] leading-[1.33] tracking-[0.06em] uppercase transition-opacity duration-600 ${isShown ? "delay-300" : "opacity-0"}`}
    >
      <div
        className="absolute transition-[top,height] duration-1000 ease-glide max-md:inset-x-[3%] max-md:top-(--phone-top) max-md:h-(--phone-height) md:top-(--top) md:left-(--left) md:h-(--height) md:w-(--width)"
        style={
          {
            "--top": em(top),
            "--phone-top": em(phoneTop),
            "--height": em(height),
            "--phone-height": em(phoneHeight),
            "--left": em(259),
            "--width": em(643),
          } as CSSProperties
        }
      >
        <div
          className={`${sheet} bg-[#1b1b1b]/35`}
          style={{
            top: em(-26),
            left: em(36),
            right: em(-30),
            bottom: em(19),
          }}
        />
        <div
          className={`${sheet} bg-[#111010]/60`}
          style={{
            top: em(-12),
            left: em(20),
            right: em(-13),
            bottom: em(5),
          }}
        />
        <div className="absolute inset-0 overflow-clip border border-white/12 bg-[#131313]">
          <div
            className="absolute inset-y-0 -left-px bg-[url(/images/home/report-edge.webp)]"
            style={{ width: em(1.925), backgroundSize: `100% ${em(129)}` }}
          />
          <div
            className="absolute flex justify-between"
            style={{ top: em(15.14), left: em(12.14), right: em(12) }}
          >
            <span className="text-white/55">{report.title}</span>
            <span className="text-[#c0752f]">
              <CountUp value={count ?? report.counts[2]} /> {report.unit}
            </span>
          </div>
          {report.rows.map((row, index) => (
            <Row key={row.id} row={row} index={index} step={step} />
          ))}
          <div
            className="absolute bottom-[0.78em] md:bottom-[1.39em]"
            style={{ left: em(12.14), right: em(12) }}
          >
            <FooterText isShown={!isFast} className="text-white/80">
              {report.scanning}
            </FooterText>
            <FooterText
              isShown={isFast && step < cardSteps.flood}
              className="text-white/80"
            >
              {report.more}
            </FooterText>
            <FooterText
              isShown={isFast && step < cardSteps.flood}
              className="right-0 text-white/25"
            >
              {report.tally}
            </FooterText>
          </div>
        </div>
      </div>
      <ExploitableRow step={step} />
    </div>
  );
}
